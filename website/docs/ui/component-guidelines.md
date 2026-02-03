---
title: "组件规范"
sidebar_label: "组件规范"
---

# 组件规范

> 常用组件使用规范 | 最后更新：2026-02-01

---

## 文件树节点

```tsx
<div
  className={cn(
    'flex h-7 cursor-pointer select-none items-center gap-1 rounded-sm px-2 text-sm hover:bg-accent/50',
    isSelected && 'bg-accent text-accent-foreground'
  )}
  style={{ paddingLeft: `${depth * 12 + 8}px` }}
>
  {/* 目录展开图标 */}
  {node.isDirectory ? (
    <ChevronRight className={cn('h-4 w-4 shrink-0 text-muted-foreground', isExpanded && 'rotate-90')} />
  ) : (
    <span className="w-4" />  {/* 占位保持对齐 */}
  )}

  {/* 文件图标 */}
  <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />

  {/* 文件名 - min-w-0 确保 truncate 生效 */}
  <span className="min-w-0 flex-1 truncate">{node.name}</span>
</div>
```

---

## 编辑器标签页

```tsx
<div className="flex h-9 shrink-0 border-b bg-muted/30">
  {tabs.map((tab) => (
    <div
      className={cn(
        'group relative flex h-9 min-w-[120px] max-w-[180px] items-center gap-2 border-r px-3 text-sm',
        isActive
          ? 'bg-background text-foreground'
          : 'bg-muted/50 text-muted-foreground hover:bg-muted'
      )}
    >
      {/* 激活指示器 */}
      {isActive && <div className="absolute inset-x-0 top-0 h-[2px] bg-primary" />}

      {/* 图标 */}
      <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />

      {/* 标题 */}
      <span className="flex-1 truncate">{tab.title}</span>

      {/* 关闭按钮 - 使用强调色 */}
      <button className="text-primary opacity-0 group-hover:opacity-100 hover:bg-primary/20">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  ))}
</div>
```

---

## 右键菜单

```tsx
<Menu open={menuOpen} onOpenChange={setMenuOpen}>
  <MenuPopup style={{ position: 'fixed', left: x, top: y }}>
    <MenuItem onClick={handler}>
      <Icon className="h-4 w-4" />
      Label
    </MenuItem>
    <MenuSeparator />
    <MenuItem variant="destructive" onClick={deleteHandler}>
      <Trash2 className="h-4 w-4" />
      Delete
    </MenuItem>
  </MenuPopup>
</Menu>
```

---

## 图标按钮

用于工具栏、搜索框等场景的小型图标按钮。

### 基础样式（无状态）

```tsx
// 普通图标按钮 - 用于关闭、刷新等操作
<button
  className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground"
>
  <X className="h-3.5 w-3.5" />
</button>
```

### 切换按钮（有选中状态）

```tsx
// 切换按钮 - 用于大小写敏感、正则等开关
<button
  className={cn(
    'flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground',
    isActive && 'bg-primary/20 text-primary'
  )}
>
  <CaseSensitive className="h-4 w-4" />
</button>
```

### 带文字的切换按钮

```tsx
// 模式切换 - 用于 Tab 切换等
<button
  className={cn(
    'flex items-center gap-1 rounded px-2 py-1 text-xs',
    isActive
      ? 'bg-primary/20 text-primary'
      : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
  )}
>
  <FileCode className="h-3.5 w-3.5" />
  Content
</button>
```

### 规则总结

| 状态 | 样式 |
|------|------|
| 默认 | `text-muted-foreground` |
| 悬停 | `hover:bg-accent/50 hover:text-foreground` |
| 选中 | `bg-primary/20 text-primary` |
| 尺寸 | `h-6 w-6`（图标按钮）或 `px-2 py-1`（带文字）|
| 图标 | `h-3.5 w-3.5` 或 `h-4 w-4` |

**注意**：
- 悬停背景使用 `bg-accent/50`（半透明），不要用 `bg-accent`（太强烈）
- 选中状态使用 `bg-primary/20 text-primary`（微妙强调），不要用 `bg-accent`

---

## 对话框

```tsx
<Dialog open={isOpen} onOpenChange={(open) => !open && onCancel()}>
  <DialogPopup>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description text.</DialogDescription>
    </DialogHeader>
    <DialogPanel>
      {/* Content */}
    </DialogPanel>
    <DialogFooter variant="bare">
      <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
      <Button onClick={onConfirm}>Confirm</Button>
    </DialogFooter>
  </DialogPopup>
</Dialog>
```

---

## Monaco Editor

### Worker 配置

避免 CSP 问题，使用本地 worker：

```tsx
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';
// ... 其他 workers

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    // ...
    return new editorWorker();
  },
};
```

### 主题同步

Monaco 主题从终端主题 (Ghostty) 生成：

```tsx
monaco.editor.defineTheme('lingshu-theme', {
  base: isDark ? 'vs-dark' : 'vs',
  inherit: true,
  rules: [
    { token: 'comment', foreground: xtermTheme.brightBlack },
    { token: 'keyword', foreground: xtermTheme.magenta },
    { token: 'string', foreground: xtermTheme.green },
    // ...
  ],
  colors: {
    'editor.background': xtermTheme.background,
    'editor.foreground': xtermTheme.foreground,
    // ...
  },
});
```

### 语言检测

使用 `path` prop 自动检测语言：

```tsx
<Editor
  path={activeTab.path}  // Monaco 根据路径自动检测语言
  value={activeTab.content}
  // ...
/>
```

---

## 动画使用

### 通用 Variants

```tsx
import {
  fadeVariants,
  scaleInVariants,
  slideUpVariants,
  heightVariants,
  springFast
} from '@/lib/motion';

// 弹出层（Dialog、Menu）
<motion.div
  variants={scaleInVariants}
  initial="initial"
  animate="animate"
  exit="exit"
  transition={springFast}
>

// 高度展开（Accordion、列表）
<motion.div
  variants={heightVariants}
  initial="initial"
  animate="animate"
  exit="exit"
  transition={springStandard}
>
```

### 微交互

```tsx
import { tapScale, hoverScale } from '@/lib/motion';
import { motion } from 'framer-motion';

// 按钮点击反馈
<motion.button whileTap={tapScale}>
  Click me
</motion.button>

// 悬浮放大
<motion.div whileHover={hoverScale}>
  Hover me
</motion.div>
```

### AnimatePresence 使用

所有条件渲染的动画元素必须用 `AnimatePresence` 包裹：

```tsx
import { AnimatePresence, motion } from 'framer-motion';

<AnimatePresence mode="wait">
  {isOpen && (
    <motion.div
      key="content"
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      Content
    </motion.div>
  )}
</AnimatePresence>
```

---

## 相关文档

- [设计系统](./design-system)
- [层级管理](./z-index-management)

---

*本文档介绍灵枢常用组件的使用规范。*
