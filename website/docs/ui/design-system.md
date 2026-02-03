---
title: "设计系统"
sidebar_label: "设计系统"
---

# 设计系统

> 灵枢 UI 设计规范 | 最后更新：2026-02-01

---

## 技术栈

- **Framework**: Electron + React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: [coss ui](https://coss.com/ui) (基于 Base UI，copy-paste 模式)
- **Icons**: Lucide React
- **Editor**: Monaco Editor (local workers, no CDN)

---

## 组件使用原则

**优先使用 @coss/ui 组件**，避免手动实现：

1. 新增 UI 需求时，先查看 [coss.com/ui](https://coss.com/ui) 是否有现成组件
2. 使用 CLI 添加组件：`npx shadcn@latest add @coss/<component>`
3. 组件存放于 `src/renderer/components/ui/`
4. 仅在 @coss/ui 无法满足时才手动实现

---

## 颜色系统

### 主题变量

使用 CSS 变量定义颜色，支持 light/dark 模式切换：

| Variable | Usage |
|----------|-------|
| `background` | 页面背景 |
| `foreground` | 主要文字 |
| `muted` | 次要背景 |
| `muted-foreground` | 次要文字 |
| `accent` | 交互元素背景 |
| `accent-foreground` | 交互元素文字 |
| `primary` | 强调色/品牌色 |
| `primary-foreground` | 强调色上的文字 |
| `destructive` | 危险操作 |

### 使用规范

```tsx
// 强调色按钮/图标
className="text-primary"
className="hover:bg-primary/20"

// 次要元素
className="text-muted-foreground"
className="bg-muted/30"

// 选中状态
className="bg-accent text-accent-foreground"

// 危险操作
variant="destructive"
```

---

## 尺寸规范

### 高度规范

| Component | Height | Tailwind |
|-----------|--------|----------|
| Tab 栏 | 36px | `h-9` |
| 树节点行 | 28px | `h-7` |
| 小按钮 | 24px | `h-6` |
| 输入框 | 36px | `h-9` |

### 间距规范

| Usage | Size | Tailwind |
|-------|------|----------|
| 紧凑间距 | 4px | `gap-1` |
| 标准间距 | 8px | `gap-2` |
| 宽松间距 | 12px | `gap-3` |
| 缩进 | 12px/层级 | `depth * 12 + 8px` |

---

## 排版

### 字体

```tsx
// 代码/编辑器
fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace'

// UI 文字
className="text-sm"  // 14px, 树节点、Tab
className="text-xs"  // 12px, 辅助信息
```

---

## 图标

### 文件图标映射

使用 Lucide icons，根据文件扩展名和目录状态选择：

```tsx
// 目录
FolderOpen  // 展开状态
Folder      // 收起状态

// 常见文件类型
FileCode    // .ts, .tsx, .js, .jsx
FileJson    // .json
FileText    // .md, .txt
FileImage   // .png, .jpg, .svg
Settings    // 配置文件
```

### 图标颜色

| Type | Color |
|------|-------|
| 目录 | `text-yellow-500` |
| TypeScript | `text-blue-500` |
| JavaScript | `text-yellow-400` |
| JSON | `text-yellow-600` |
| Markdown | `text-gray-400` |
| 图片 | `text-purple-500` |
| 默认 | `text-muted-foreground` |

---

## Flexbox 技巧

### 文本截断对齐

```tsx
// 父容器
className="flex items-center gap-1"

// 固定宽度元素
className="h-4 w-4 shrink-0"

// 可截断文本
className="min-w-0 flex-1 truncate"
```

`min-w-0` 是关键 - 允许 flex 子元素收缩到内容尺寸以下。

---

## 动画系统

本项目使用 **Framer Motion** 作为动画库，配置集中在 `src/renderer/lib/motion.ts`。

### 设计原则

- **快速响应**：动画时长控制在 150-200ms，保持操作效率
- **Spring 物理**：使用 Spring 弹性动画，带来自然的物理感
- **GPU 加速**：优先使用 `transform`、`opacity` 属性，启用硬件加速

### Spring 配置

| 名称 | 参数 | 适用场景 |
|------|------|----------|
| `springFast` | stiffness: 500, damping: 30 | Dialog、Menu 等弹出层 |
| `springStandard` | stiffness: 400, damping: 30 | 面板伸缩、布局动画 |
| `springGentle` | stiffness: 300, damping: 25 | Tooltip、微交互 |

### 性能注意事项

1. **避免频繁的 `height: 'auto'`**：对大列表使用虚拟化
2. **使用 `will-change` 谨慎**：仅在必要时添加
3. **避免同时动画多个属性**：优先使用 `transform` 系属性

---

## 相关文档

- [组件规范](./component-guidelines)
- [层级管理](./z-index-management)

---

*本文档是灵枢项目的 UI 设计规范。*
