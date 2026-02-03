---
title: "Design System"
sidebar_label: "Design System"
---

# Design System

> LingShu UI Design Specification | Last Updated: 2026-02-01

---

## Tech Stack

- **Framework**: Electron + React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: [coss ui](https://coss.com/ui) (based on Base UI, copy-paste pattern)
- **Icons**: Lucide React
- **Editor**: Monaco Editor (local workers, no CDN)

---

## Component Usage Principles

**Prefer using @coss/ui components**, avoid manual implementation:

1. When adding new UI requirements, first check [coss.com/ui](https://coss.com/ui) for existing components
2. Use CLI to add components: `npx shadcn@latest add @coss/<component>`
3. Components are stored in `src/renderer/components/ui/`
4. Only implement manually when @coss/ui cannot meet the requirements

---

## Color System

### Theme Variables

Colors are defined using CSS variables, supporting light/dark mode switching:

| Variable | Usage |
|----------|-------|
| `background` | Page background |
| `foreground` | Primary text |
| `muted` | Secondary background |
| `muted-foreground` | Secondary text |
| `accent` | Interactive element background |
| `accent-foreground` | Interactive element text |
| `primary` | Accent/Brand color |
| `primary-foreground` | Text on accent color |
| `destructive` | Dangerous operations |

### Usage Guidelines

```tsx
// Accent color buttons/icons
className="text-primary"
className="hover:bg-primary/20"

// Secondary elements
className="text-muted-foreground"
className="bg-muted/30"

// Selected state
className="bg-accent text-accent-foreground"

// Dangerous operations
variant="destructive"
```

---

## Dimension Specifications

### Height Specifications

| Component | Height | Tailwind |
|-----------|--------|----------|
| Tab bar | 36px | `h-9` |
| Tree node row | 28px | `h-7` |
| Small button | 24px | `h-6` |
| Input field | 36px | `h-9` |

### Spacing Specifications

| Usage | Size | Tailwind |
|-------|------|----------|
| Compact spacing | 4px | `gap-1` |
| Standard spacing | 8px | `gap-2` |
| Relaxed spacing | 12px | `gap-3` |
| Indentation | 12px/level | `depth * 12 + 8px` |

---

## Typography

### Fonts

```tsx
// Code/Editor
fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, monospace'

// UI text
className="text-sm"  // 14px, tree nodes, tabs
className="text-xs"  // 12px, auxiliary info
```

---

## Icons

### File Icon Mapping

Uses Lucide icons, selected based on file extension and directory state:

```tsx
// Directories
FolderOpen  // Expanded state
Folder      // Collapsed state

// Common file types
FileCode    // .ts, .tsx, .js, .jsx
FileJson    // .json
FileText    // .md, .txt
FileImage   // .png, .jpg, .svg
Settings    // Config files
```

### Icon Colors

| Type | Color |
|------|-------|
| Directory | `text-yellow-500` |
| TypeScript | `text-blue-500` |
| JavaScript | `text-yellow-400` |
| JSON | `text-yellow-600` |
| Markdown | `text-gray-400` |
| Image | `text-purple-500` |
| Default | `text-muted-foreground` |

---

## Flexbox Tips

### Text Truncation Alignment

```tsx
// Parent container
className="flex items-center gap-1"

// Fixed width elements
className="h-4 w-4 shrink-0"

// Truncatable text
className="min-w-0 flex-1 truncate"
```

`min-w-0` is the key - it allows flex children to shrink below their content size.

---

## Animation System

This project uses **Framer Motion** as the animation library, with configuration centralized in `src/renderer/lib/motion.ts`.

### Design Principles

- **Fast response**: Animation duration kept within 150-200ms to maintain operational efficiency
- **Spring physics**: Uses spring elastic animations for a natural physical feel
- **GPU acceleration**: Prioritizes `transform` and `opacity` properties for hardware acceleration

### Spring Configurations

| Name | Parameters | Use Cases |
|------|------------|-----------|
| `springFast` | stiffness: 500, damping: 30 | Dialog, Menu, and other popups |
| `springStandard` | stiffness: 400, damping: 30 | Panel expansion, layout animations |
| `springGentle` | stiffness: 300, damping: 25 | Tooltip, micro-interactions |

### Performance Considerations

1. **Avoid frequent `height: 'auto'`**: Use virtualization for large lists
2. **Use `will-change` sparingly**: Only add when necessary
3. **Avoid animating multiple properties simultaneously**: Prefer `transform`-based properties

---

## Related Documents

- [Component Guidelines](./component-guidelines)
- [Z-Index Management](./z-index-management)

---

*This document is the UI design specification for the LingShu project.*
