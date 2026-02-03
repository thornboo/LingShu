---
title: "Component Guidelines"
sidebar_label: "Component Guidelines"
---

# Component Guidelines

> Common Component Usage Guidelines | Last Updated: 2026-02-01

---

## File Tree Node

```tsx
<div
  className={cn(
    'flex h-7 cursor-pointer select-none items-center gap-1 rounded-sm px-2 text-sm hover:bg-accent/50',
    isSelected && 'bg-accent text-accent-foreground'
  )}
  style={{ paddingLeft: `${depth * 12 + 8}px` }}
>
  {/* Directory expand icon */}
  {node.isDirectory ? (
    <ChevronRight className={cn('h-4 w-4 shrink-0 text-muted-foreground', isExpanded && 'rotate-90')} />
  ) : (
    <span className="w-4" />  {/* Placeholder for alignment */}
  )}

  {/* File icon */}
  <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />

  {/* File name - min-w-0 ensures truncate works */}
  <span className="min-w-0 flex-1 truncate">{node.name}</span>
</div>
```

---

## Editor Tabs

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
      {/* Active indicator */}
      {isActive && <div className="absolute inset-x-0 top-0 h-[2px] bg-primary" />}

      {/* Icon */}
      <Icon className={cn('h-4 w-4 shrink-0', iconColor)} />

      {/* Title */}
      <span className="flex-1 truncate">{tab.title}</span>

      {/* Close button - uses accent color */}
      <button className="text-primary opacity-0 group-hover:opacity-100 hover:bg-primary/20">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  ))}
</div>
```

---

## Context Menu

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

## Icon Buttons

Small icon buttons used in toolbars, search boxes, and similar scenarios.

### Basic Style (Stateless)

```tsx
// Plain icon button - used for close, refresh, etc.
<button
  className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground"
>
  <X className="h-3.5 w-3.5" />
</button>
```

### Toggle Button (With Selected State)

```tsx
// Toggle button - used for case sensitivity, regex, etc.
<button
  className={cn(
    'flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground',
    isActive && 'bg-primary/20 text-primary'
  )}
>
  <CaseSensitive className="h-4 w-4" />
</button>
```

### Toggle Button with Text

```tsx
// Mode toggle - used for tab switching, etc.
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

### Rules Summary

| State | Style |
|-------|-------|
| Default | `text-muted-foreground` |
| Hover | `hover:bg-accent/50 hover:text-foreground` |
| Selected | `bg-primary/20 text-primary` |
| Size | `h-6 w-6` (icon button) or `px-2 py-1` (with text) |
| Icon | `h-3.5 w-3.5` or `h-4 w-4` |

**Notes**:
- Hover background uses `bg-accent/50` (semi-transparent), do not use `bg-accent` (too strong)
- Selected state uses `bg-primary/20 text-primary` (subtle emphasis), do not use `bg-accent`

---

## Dialog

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

### Worker Configuration

To avoid CSP issues, use local workers:

```tsx
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';
// ... other workers

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    // ...
    return new editorWorker();
  },
};
```

### Theme Synchronization

Monaco theme is generated from the terminal theme (Ghostty):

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

### Language Detection

Uses the `path` prop for automatic language detection:

```tsx
<Editor
  path={activeTab.path}  // Monaco auto-detects language based on path
  value={activeTab.content}
  // ...
/>
```

---

## Animation Usage

### Common Variants

```tsx
import {
  fadeVariants,
  scaleInVariants,
  slideUpVariants,
  heightVariants,
  springFast
} from '@/lib/motion';

// Popups (Dialog, Menu)
<motion.div
  variants={scaleInVariants}
  initial="initial"
  animate="animate"
  exit="exit"
  transition={springFast}
>

// Height expansion (Accordion, Lists)
<motion.div
  variants={heightVariants}
  initial="initial"
  animate="animate"
  exit="exit"
  transition={springStandard}
>
```

### Micro-interactions

```tsx
import { tapScale, hoverScale } from '@/lib/motion';
import { motion } from 'framer-motion';

// Button click feedback
<motion.button whileTap={tapScale}>
  Click me
</motion.button>

// Hover zoom
<motion.div whileHover={hoverScale}>
  Hover me
</motion.div>
```

### AnimatePresence Usage

All conditionally rendered animated elements must be wrapped with `AnimatePresence`:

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

## Related Documents

- [Design System](./design-system)
- [Z-Index Management](./z-index-management)

---

*This document describes the usage guidelines for common components in LingShu.*
