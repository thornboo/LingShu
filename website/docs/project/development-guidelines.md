---
title: "开发规范"
sidebar_label: "开发规范"
---

# 开发规范

> 代码与文档规范 | 最后更新：2026-02-02

---

## 代码规范

### 注释语言

**所有代码注释必须使用英文**，以确保代码的国际化兼容性和广泛协作。

```typescript
// ✅ Good
// Initialize the terminal instance with default configuration
const terminal = new Terminal(options);

// ❌ Bad
// 使用默认配置初始化终端实例
const terminal = new Terminal(options);
```

### 注释要求

在以下场景**必须添加注释**：

1. **复杂业务逻辑** — 解释 why，而非 what
2. **非显而易见的代码** — 魔法数字、特殊处理、workaround
3. **公共 API** — 函数、类、接口的用途和参数说明
4. **TODO/FIXME** — 待办事项和已知问题

```typescript
// ✅ Good - Explain the reason
// Use RAF buffering to prevent UI freezing during rapid terminal output
const flushBuffer = () => {
  requestAnimationFrame(() => {
    terminal.write(buffer);
    buffer = '';
  });
};

// ✅ Good - Public API documentation
/**
 * Create a new worktree for parallel development
 * @param branch - Branch name for the new worktree
 * @param startPoint - Optional starting commit/branch
 * @returns The created worktree information
 */
export async function createWorktree(branch: string, startPoint?: string): Promise<Worktree>

// ✅ Good - Mark known issues
// FIXME: This is a temporary workaround for electron#12345, remove after upgrade
```

---

## 文档规范

### 语言分布

项目采用**双语文档结构**，支持国际化：

- **根目录文档**（README.md、CONTRIBUTING.md、CHANGELOG.md、CLAUDE.md）使用**英文**
- **website/i18n/en/docusaurus-plugin-content-docs/current/** 目录下使用**英文**
- **website/docs/** 目录下使用**中文**

### 文件命名

**文档文件名使用英文 (kebab-case)**，目录名使用英文。

```
website/docs/
├── guide/              # ✅ 目录名英文
│   ├── getting-started.md      # ✅ 文件名英文
│   └── interface-overview.md
├── features/
│   ├── code-editor.md
│   └── integrated-terminal.md
└── project/
    └── faq.md
```

### 文档结构

每个文档应包含：

1. **标题** — 一级标题，与文件名一致
2. **元信息** — 简短描述和更新日期
3. **正文** — 使用适当的标题层级组织内容

```markdown
# 文档标题

> 简短描述 | 最后更新：YYYY-MM-DD

---

## 一级章节

### 二级章节

正文内容...
```

---

## 提交规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<type>[scope]: <description>

[optional body]
```

| 类型 | 说明 |
|------|------|
| `feat` | 新功能 |
| `fix` | 问题修复 |
| `docs` | 文档更新 |
| `style` | 代码风格（不影响逻辑） |
| `refactor` | 重构 |
| `perf` | 性能优化 |
| `test` | 测试相关 |
| `chore` | 杂项维护 |

---

## 代码风格

项目使用 **Biome** 进行代码检查和格式化：

```bash
pnpm lint         # 检查代码
pnpm lint:fix     # 自动修复
```

---

## 相关文档

- [贡献指南](contributing)
- [设计系统](../ui/design-system)
- [组件规范](../ui/component-guidelines)

---

*本文档定义灵枢项目的开发规范。*
