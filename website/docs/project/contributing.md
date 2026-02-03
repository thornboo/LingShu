---
title: "贡献指南"
sidebar_label: "贡献指南"
---

# 贡献指南

感谢你对灵枢 (LingShu) 项目的关注！本文档提供完整的贡献指南和开发环境说明。

> 本文档为 [CONTRIBUTING.md](https://github.com/thornboo/LingShu/blob/master/CONTRIBUTING.md) 的中文版本。

## 目录

- [开发环境搭建](#开发环境搭建)
- [项目架构概览](#项目架构概览)
- [开发工作流](#开发工作流)
- [代码规范](#代码规范)
- [提交规范](#提交规范)
- [Pull Request 流程](#pull-request-流程)
- [文档贡献](#文档贡献)
- [Issue 和 PR 模板](#issue-和-pr-模板)

---

## 开发环境搭建

### 前置要求

- **Node.js** 20+（查看 `package.json` engines 字段）
- **pnpm** 10.26+
- **Git** 2.20+
- **C/C++ 编译工具链**（用于编译 `node-pty` 原生依赖）

### 原生依赖编译

灵枢依赖 `node-pty`（虚拟终端），这是一个需要编译的原生 C++ 模块。请确保安装以下编译工具：

**macOS：**
```bash
# 安装 Xcode Command Line Tools
xcode-select --install
```

**Windows：**
```bash
# 方式一：使用 windows-build-tools
npm install -g windows-build-tools

# 方式二：手动安装
# 1. 安装 Visual Studio Build Tools (选择 "C++ build tools" 工作负载)
# 2. 安装 Python 3.x
```

**Linux (Ubuntu/Debian)：**
```bash
sudo apt-get install build-essential python3 libx11-dev libxkbfile-dev
```

**Linux (Fedora/RHEL)：**
```bash
sudo dnf groupinstall "Development Tools"
sudo dnf install python3 libX11-devel libxkbfile-devel
```

### 安装和启动

```bash
# 1. Fork 并克隆仓库
git clone https://github.com/YOUR_USERNAME/LingShu.git
cd LingShu

# 2. 安装依赖
pnpm install

# 3. 启动开发模式
pnpm dev
```

> **提示**：如果 `pnpm install` 时 `node-pty` 编译失败，请检查上述编译工具是否正确安装。

### 常用命令

```bash
pnpm dev              # 开发模式（热重载）
pnpm lint             # 代码检查
pnpm lint:fix         # 自动修复代码问题
pnpm typecheck        # TypeScript 类型检查
pnpm build:mac        # macOS 构建
pnpm build:win        # Windows 构建
pnpm build:linux      # Linux 构建
```

---

## 项目架构概览

灵枢采用 Electron 的标准三层架构：

```
src/
├── main/              # Electron 主进程（Node.js 后端）
│   ├── index.ts       # 主进程入口
│   ├── ipc/           # IPC 处理器（18 个模块）
│   └── services/      # 业务服务（Git、终端、Claude、AI 等）
├── renderer/          # React 渲染进程（前端 UI）
│   ├── components/    # React 组件（100+）
│   ├── stores/        # Zustand 状态管理（15 个 Store）
│   ├── hooks/         # 自定义 Hooks（19 个）
│   └── lib/           # 工具库
├── preload/           # 预加载脚本（ContextBridge API）
└── shared/            # 共享类型定义（16 个模块）
```

详细架构说明请参阅 [系统架构](../architecture/system-architecture)。

### Electron 开发注意事项

#### 主进程 vs 渲染进程

| 维度 | 主进程 (`src/main/`) | 渲染进程 (`src/renderer/`) |
|------|---------------------|--------------------------|
| 环境 | Node.js | 浏览器（Chromium） |
| 能力 | 文件系统、进程管理、系统 API | UI 渲染、用户交互 |
| 通信 | `ipcMain.handle()` | `window.api.xxx()` |
| 调试 | 终端日志 | Chrome DevTools |

#### IPC 通信规则

1. **渲染进程不可直接访问 Node.js API**（安全限制）
2. 所有系统操作必须通过 IPC 通道：
   - 渲染进程调用：`window.api.xxx()`
   - Preload 层桥接：`ipcRenderer.invoke(channel, args)`
   - 主进程处理：`ipcMain.handle(channel, handler)`
3. 新增 IPC 通道需要在三个位置同步修改：
   - `src/shared/types/ipc.ts`：定义通道常量
   - `src/main/ipc/xxx.ts`：实现处理器
   - `src/preload/index.ts`：暴露 API

#### 热重载限制

- **渲染进程**：Vite HMR，修改即时生效
- **主进程**：需要重启应用才能生效（`pnpm dev` 会自动重启）
- **预加载脚本**：需要重启应用

---

## 开发工作流

### 分支管理

从 `master` 分支创建功能分支：

```bash
git checkout -b feature/your-feature master
git checkout -b fix/your-bugfix master
```

分支命名规范：
- `feature/description` — 新功能
- `fix/description` — Bug 修复
- `docs/description` — 文档更新
- `refactor/description` — 代码重构

### 开发流程

1. 创建功能分支
2. 编写代码
3. 运行检查：`pnpm lint && pnpm typecheck`
4. 提交代码（遵循提交规范）
5. 推送并创建 PR

---

## 代码规范

### Biome

灵枢使用 [Biome](https://biomejs.dev/) 进行代码检查和格式化：

```bash
# 检查代码问题
pnpm lint

# 自动修复
pnpm lint:fix

# 类型检查
pnpm typecheck
```

**在提交前务必运行以上命令**。项目配置了 `husky` + `lint-staged`，会在 `git commit` 时自动检查。

### UI 开发规范

灵枢有完整的 UI 设计系统，请严格遵循：

- **详细规范**：[设计系统](../ui/design-system)
- **z-index 规范**：[层级管理](../ui/z-index-management)

**核心原则**：

1. **组件优先**：优先使用 `src/renderer/components/ui/` 中的现有组件
2. **颜色使用 CSS 变量**：`text-primary`、`bg-accent`、`text-muted-foreground`
3. **尺寸规范**：
   - Tab 栏高度：`h-9`
   - 树节点行高：`h-7`
   - 小按钮：`h-6`
4. **图标**：使用 Lucide React 图标库
5. **文本截断**：`min-w-0 flex-1 truncate` + 固定元素 `shrink-0`
6. **动画**：使用 Framer Motion，参考 `src/renderer/lib/motion.ts`

### TypeScript 规范

- 所有代码必须通过 TypeScript 严格模式检查
- IPC 通道使用 `src/shared/types/ipc.ts` 中的常量
- 新增类型定义放入 `src/shared/types/` 对应模块

---

## 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
<类型>[可选作用域]: <描述>

[可选正文]

[可选脚注]
```

### 类型

| 类型 | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | `feat(editor): add syntax highlighting for Python` |
| `fix` | Bug 修复 | `fix(terminal): resolve cursor position issue on resize` |
| `docs` | 文档更新 | `docs: update installation instructions` |
| `style` | 代码风格 | `style: format with biome` |
| `refactor` | 重构 | `refactor(git): extract worktree logic to service` |
| `perf` | 性能优化 | `perf(terminal): optimize WebGL rendering` |
| `test` | 测试 | `test(git): add worktree service tests` |
| `chore` | 杂项维护 | `chore: update dependencies` |

### 作用域

常用作用域：
- `editor` — 编辑器相关
- `terminal` — 终端相关
- `git` — Git/Worktree 相关
- `agent` — Agent 相关
- `claude` — Claude 集成
- `settings` — 设置系统
- `ui` — UI 组件
- `ipc` — IPC 通信

---

## Pull Request 流程

### 创建 PR

1. 从 `master` 创建功能分支
2. 完成开发和测试
3. 运行 `pnpm lint && pnpm typecheck` 确保通过
4. 推送到你的 Fork
5. 创建 Pull Request 到 `master` 分支

### PR 要求

- [ ] 代码通过 lint 检查（`pnpm lint`）
- [ ] 代码通过类型检查（`pnpm typecheck`）
- [ ] PR 描述清楚说明了变更内容和目的
- [ ] 关联了相关 Issue（如有）
- [ ] 新增功能包含必要的文档更新
- [ ] 遵循现有的代码风格和架构模式

### PR 描述模板

```markdown
## 变更说明

简要描述此 PR 的内容和目的。

## 变更类型

- [ ] 新功能 (feat)
- [ ] Bug 修复 (fix)
- [ ] 文档更新 (docs)
- [ ] 重构 (refactor)
- [ ] 其他

## 测试方式

描述如何测试此变更。

## 相关 Issue

Closes #xxx
```

---

## 文档贡献

### 文档结构

灵枢的文档全部收敛在 `website/` 下，通过 Docusaurus i18n 提供中英文版本：

```
LingShu/
├── README.md            # 项目门面（英文）
├── CONTRIBUTING.md      # 贡献指南（英文）
├── CHANGELOG.md         # 版本变更记录（英文）
└── website/
    ├── docs/                # 文档源（简体中文，默认）
    │   ├── project/             # 项目文档
    │   ├── guide/               # 用户指南
    │   ├── features/            # 功能说明
    │   ├── tutorials/           # 使用教程
    │   ├── architecture/        # 架构文档
    │   ├── ui/                  # UI 设计规范
    │   ├── api/                 # API 参考
    │   └── dev-plan/            # 开发计划
    ├── i18n/en/docusaurus-plugin-content-docs/current/
    │                          # 文档源（英文翻译，与 docs/ 结构一致）
    └── static/img/            # 文档图片、Logo、Social Card
```

### 文档编写规范

1. **语言**：中文文档在 `website/docs/`；英文翻译在 `website/i18n/en/docusaurus-plugin-content-docs/current/`；根目录文档（如 `README.md`）使用英文
2. **格式**：Markdown 格式，注意正确的标题层级
3. **更新时间**：每个文档底部或头部标注最后更新时间
4. **交叉引用**：使用相对路径引用其他文档
5. **截图占位**：暂未有截图时使用 `<!-- TODO: 添加截图 -->` 占位
6. **技术信息一致性**：确保文档中的版本号、依赖、路径与实际代码一致

---

## Issue 和 PR 模板

### Bug Report 模板

```markdown
### 问题描述

简要描述遇到的问题。

### 复现步骤

1. ...
2. ...
3. ...

### 期望行为

描述期望的正确行为。

### 实际行为

描述实际看到的行为。

### 环境信息

- 操作系统：
- 灵枢版本：
- Node.js 版本（如从源码构建）：
```

### Feature Request 模板

```markdown
### 功能描述

描述希望添加的功能。

### 使用场景

描述为什么需要这个功能，解决什么问题。

### 建议实现方式

如有实现思路，请描述。
```

---

## 有问题？

如有任何疑问，欢迎：

1. 在 [GitHub Issues](https://github.com/thornboo/LingShu/issues) 中提问
2. 查看 [常见问题](faq)

---

*感谢你的贡献，让灵枢变得更好！*
