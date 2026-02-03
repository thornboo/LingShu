#!/usr/bin/env python3
"""
One-off migration for existing Markdown docs so they work well with Docusaurus:
1) Prepend YAML frontmatter (title/sidebar_label), with special handling for docs/*/index.md.
2) Rewrite internal links from *.md to Docusaurus routes (strip extension).
3) Rewrite image paths to Docusaurus static paths (use /img/...).

This script is intentionally conservative (no Markdown AST dependency) and avoids
touching code fences to reduce the risk of corrupting code examples.
"""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
WEBSITE_DIR = ROOT / "website"
DOCS_ZH_DIR = WEBSITE_DIR / "docs"
DOCS_EN_DIR = (
    WEBSITE_DIR / "i18n" / "en" / "docusaurus-plugin-content-docs" / "current"
)

DOCS_DIRS: tuple[tuple[str, Path], ...] = (
    ("zh", DOCS_ZH_DIR),
    ("en", DOCS_EN_DIR),
)


ROOT_FILE_TO_GITHUB_URL = {
    "CONTRIBUTING.md": "https://github.com/thornboo/LingShu/blob/master/CONTRIBUTING.md",
    "CHANGELOG.md": "https://github.com/thornboo/LingShu/blob/master/CHANGELOG.md",
    "NOTICE.md": "https://github.com/thornboo/LingShu/blob/master/NOTICE.md",
    "LICENSE": "https://github.com/thornboo/LingShu/blob/master/LICENSE",
}


SPECIAL_PAGE_FRONTMATTER = {
    # Both locales share the same frontmatter as per the migration plan.
    ("zh", "index.md"): "---\nslug: \"/\"\ntitle: \"灵枢 (LingShu)\"\nsidebar_label: \"首页\"\n---\n",
    ("en", "index.md"): "---\nslug: \"/\"\ntitle: \"灵枢 (LingShu)\"\nsidebar_label: \"首页\"\n---\n",
}


SPECIAL_PLAN_TITLES = {
    # Better sidebar labels for roadmap docs (these files don't consistently have a clear H1).
    ("zh", "dev-plan/plans/phase1-zero-config.md"): "Phase 1：零配置体验",
    ("zh", "dev-plan/plans/phase2-workflow-engine.md"): "Phase 2：工作流引擎",
    ("zh", "dev-plan/plans/phase3-quality-control.md"): "Phase 3：质量控制",
    ("en", "dev-plan/plans/phase1-zero-config.md"): "Phase 1: Zero Config",
    ("en", "dev-plan/plans/phase2-workflow-engine.md"): "Phase 2: Workflow Engine",
    ("en", "dev-plan/plans/phase3-quality-control.md"): "Phase 3: Quality Control",
}


@dataclass(frozen=True)
class RewriteContext:
    locale: str  # "zh" or "en"


MD_LINK_RE = re.compile(r"(?P<prefix>!?\[[^\]]*\]\()(?P<target>[^)\s]+)(?P<suffix>\))")


def _is_code_fence_toggle(line: str) -> bool:
    stripped = line.lstrip()
    return stripped.startswith("```")


def _extract_title(markdown: str) -> str | None:
    in_fence = False
    for line in markdown.splitlines():
        if _is_code_fence_toggle(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{1,6})\s+(.+?)\s*$", line)
        if not m:
            continue
        # Prefer the earliest meaningful heading, regardless of level.
        return m.group(2).strip()
    return None


def _make_frontmatter(title: str) -> str:
    quoted = _yaml_quote(title)
    return f"---\ntitle: {quoted}\nsidebar_label: {quoted}\n---\n"


def _yaml_quote(value: str) -> str:
    # Always use double quotes to avoid YAML parsing issues with ":" and other special characters.
    escaped = value.replace("\\", "\\\\").replace('"', '\\"')
    return f"\"{escaped}\""


def _rewrite_target(target: str, ctx: RewriteContext) -> str:
    # Preserve fragment identifiers.
    if "#" in target:
        path_part, frag = target.split("#", 1)
        rewritten = _rewrite_target(path_part, ctx)
        return f"{rewritten}#{frag}"

    # External / special protocols.
    lowered = target.lower()
    if lowered.startswith(("http://", "https://", "mailto:", "tel:")):
        return target

    # Known root files referenced from docs.
    root_file = target.replace("\\", "/").rsplit("/", 1)[-1]
    if root_file in ROOT_FILE_TO_GITHUB_URL:
        return ROOT_FILE_TO_GITHUB_URL[root_file]

    # Directory "index" shortcuts are not available; point to the first doc in that section.
    if target in ("../features/", "../features"):
        return "../features/code-editor"
    if target in ("../tutorials/", "../tutorials"):
        return "../tutorials/basic-operations"

    # Fix legacy Chinese filenames that don't exist on disk.
    legacy_map = {
        "./系统架构.md": "./system-architecture",
        "./主进程架构.md": "./main-process-architecture",
        "./渲染进程架构.md": "./renderer-process-architecture",
        "./IPC通信设计.md": "./ipc-communication-design",
        "./IPC通道列表.md": "./ipc-channels",
    }
    if target in legacy_map:
        return legacy_map[target]

    # Switch language links (index pages use HTML <a>, but allow Markdown too).
    if target == "../en/index.md":
        return "/en/docs/"
    if target == "../zh/index.md":
        return "/docs/"

    # Convert docs links from "*.md" to doc routes (strip extension).
    if target.endswith(".md"):
        return target[: -len(".md")]

    return target


def _rewrite_line(line: str, ctx: RewriteContext) -> str:
    # MDX treats "<7" as a JSX tag start; escape numeric comparisons in plain text.
    line = re.sub(r"<(?=\d)", "&lt;", line)

    # HTML language switch in index docs.
    line = line.replace('href="../en/index.md"', 'href="/en/docs/"')
    line = line.replace('href="../zh/index.md"', 'href="/docs/"')

    # Move docs assets to website/static/img (handled in Step 6).
    line = line.replace("../../assets/", "/img/")
    line = line.replace("../assets/", "/img/")
    line = line.replace("..//img/", "/img/")

    def replace_match(m: re.Match[str]) -> str:
        prefix = m.group("prefix")
        target = m.group("target")
        suffix = m.group("suffix")
        return f"{prefix}{_rewrite_target(target, ctx)}{suffix}"

    return MD_LINK_RE.sub(replace_match, line)


def _rewrite_markdown(markdown: str, ctx: RewriteContext) -> str:
    out_lines: list[str] = []
    in_fence = False
    for line in markdown.splitlines(keepends=True):
        if _is_code_fence_toggle(line):
            in_fence = not in_fence
            out_lines.append(line)
            continue
        if in_fence:
            out_lines.append(line)
            continue
        out_lines.append(_rewrite_line(line, ctx))
    return "".join(out_lines)


def _has_frontmatter(markdown: str) -> bool:
    return markdown.startswith("---\n")


def _normalize_frontmatter(markdown: str) -> str:
    if not _has_frontmatter(markdown):
        return markdown

    end_marker = "\n---\n"
    end_index = markdown.find(end_marker, len("---\n"))
    if end_index == -1:
        return markdown

    fm_body = markdown[len("---\n") : end_index]
    rest = markdown[end_index + len(end_marker) :]

    fm_lines = fm_body.splitlines()
    out: list[str] = []
    for line in fm_lines:
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            out.append(line)
            continue
        if ":" not in line:
            out.append(line)
            continue

        key, raw_value = line.split(":", 1)
        key_stripped = key.strip()
        value_stripped = raw_value.strip()

        if key_stripped in ("title", "sidebar_label"):
            if value_stripped.startswith(("\"", "'")):
                out.append(f"{key_stripped}: {value_stripped}")
            else:
                out.append(f"{key_stripped}: {_yaml_quote(value_stripped)}")
            continue

        out.append(line)

    normalized = "---\n" + "\n".join(out) + end_marker + rest
    return normalized


def _relative_key_by_base(path: Path, base_dir: Path, locale: str) -> tuple[str, str]:
    rel = path.relative_to(base_dir).as_posix()
    # ("zh", "guide/getting-started.md")
    return locale, rel


def main() -> int:
    doc_paths: list[tuple[str, Path, Path]] = []
    for locale, base_dir in DOCS_DIRS:
        if not base_dir.exists():
            continue
        for path in base_dir.rglob("*.md"):
            doc_paths.append((locale, base_dir, path))

    if not doc_paths:
        print("[migrate] no markdown files found in website docs dirs", file=sys.stderr)
        return 1

    changed = 0
    for locale, base_dir, path in sorted(doc_paths, key=lambda item: item[2].as_posix()):
        ctx = RewriteContext(locale=locale)

        original = path.read_text(encoding="utf-8")
        rel_key = _relative_key_by_base(path, base_dir, locale)

        rewritten = _rewrite_markdown(original, ctx)

        # Frontmatter insertion.
        if not _has_frontmatter(rewritten):
            if rel_key in SPECIAL_PAGE_FRONTMATTER:
                fm = SPECIAL_PAGE_FRONTMATTER[rel_key]
                rewritten = fm + "\n" + rewritten
            else:
                title = SPECIAL_PLAN_TITLES.get(rel_key)
                if not title:
                    title = _extract_title(rewritten)
                if not title:
                    # Fall back to a safe, deterministic title.
                    title = path.stem
                rewritten = _make_frontmatter(title) + "\n" + rewritten
        else:
            rewritten = _normalize_frontmatter(rewritten)

        if rewritten != original:
            path.write_text(rewritten, encoding="utf-8")
            changed += 1

    print(f"[migrate] updated {changed} file(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
