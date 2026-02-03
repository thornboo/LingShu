---
title: "Z-Index Management"
sidebar_label: "Z-Index Management"
---

# Z-Index Management

> Z-Index System Specification | Last Updated: 2026-02-01

---

## Overview

This project uses a unified z-index token system to manage the stacking order of all UI components, avoiding layer conflicts caused by hardcoded values.

**Core Principles**:

- ✅ **Always use** `Z_INDEX` tokens, never hardcode values
- ✅ **Prefer** semantic token names (e.g., `DROPDOWN`, `MODAL_CONTENT`)
- ✅ **Follow the layer hierarchy**, do not arbitrarily elevate component layers
- ❌ **Never use** arbitrary values (e.g., `z-index: 9999`)

---

## Z-Index Token Definitions

File location: `src/renderer/lib/z-index.ts`

```typescript
export const Z_INDEX = {
  BASE: 0,                    // Base content layer (main window)
  SETTINGS_WINDOW: 10,        // Settings floating window
  DROPDOWN: 40,               // Dropdown menus, Popover
  MODAL_BACKDROP: 50,         // Modal window backdrop
  MODAL_CONTENT: 51,          // Modal window content
  NESTED_MODAL_BACKDROP: 70,  // Nested modal window backdrop
  NESTED_MODAL_CONTENT: 71,   // Nested modal window content
  TOOLTIP: 100,               // Tooltip info
  TOAST: 110,                 // Notification messages
} as const;
```

### Layer Hierarchy Diagram

```
z-index 110  ← Toast notifications (highest global level, system-level alerts)
z-index 100  ← Tooltip (hover tips)
z-index 71   ← Nested Dialog content
z-index 70   ← Nested Dialog backdrop
z-index 51   ← Regular Dialog content
z-index 50   ← Regular Dialog backdrop
z-index 40   ← Dropdown/Select/Combobox/Popover
z-index 10   ← Settings floating window
z-index 0    ← Main window (default level)
```

---

## Usage Guide

### 1. Import Tokens

```typescript
import { Z_INDEX } from "@/renderer/lib/z-index";
```

### 2. Apply to Components

#### Inline Styles

```typescript
<div style={{ zIndex: Z_INDEX.DROPDOWN }}>
  {/* Dropdown menu content */}
</div>
```

#### Component Props

Many UI components have built-in z-index support, using tokens as default values:

```typescript
// Select component already uses Z_INDEX.DROPDOWN by default
<Select>
  <SelectTrigger>Select an option</SelectTrigger>
  <SelectContent>
    {/* Content */}
  </SelectContent>
</Select>

// Override if needed (rarely necessary)
<SelectContent zIndex={Z_INDEX.TOOLTIP}>
  {/* Content */}
</SelectContent>
```

### 3. Dialog Nesting Scenarios

When a Dialog appears inside a settings window or another Dialog, use the `zIndexLevel` property:

```typescript
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Regular Dialog (default)
<Dialog>
  <DialogContent>
    {/* Content */}
  </DialogContent>
</Dialog>

// Nested Dialog (inside settings window or another Dialog)
<Dialog>
  <DialogContent zIndexLevel="nested">
    {/* Content */}
  </DialogContent>
</Dialog>
```

`zIndexLevel` mapping:

- `"base"` (default) → `MODAL_CONTENT` (51)
- `"nested"` → `NESTED_MODAL_CONTENT` (71)

---

## Common Scenario Examples

### Regular Dropdown Menu

```typescript
import { Z_INDEX } from '@/renderer/lib/z-index';

function MyDropdown() {
  return (
    <div className="relative">
      <button>Open menu</button>
      <div
        className="absolute top-full mt-2 rounded-lg border bg-popover"
        style={{ zIndex: Z_INDEX.DROPDOWN }}
      >
        {/* Menu items */}
      </div>
    </div>
  );
}
```

### Modal Dialog

```typescript
import { Dialog, DialogContent } from '@/components/ui/dialog';

function MyDialog() {
  return (
    <Dialog>
      {/* DialogContent automatically uses Z_INDEX.MODAL_CONTENT */}
      <DialogContent>
        <h2>Title</h2>
        <p>Content</p>
      </DialogContent>
    </Dialog>
  );
}
```

### Toast Notification

```typescript
import { Z_INDEX } from '@/renderer/lib/z-index';

function ToastContainer() {
  return (
    <div
      className="fixed bottom-4 right-4"
      style={{ zIndex: Z_INDEX.TOAST }}
    >
      {/* Toast content */}
    </div>
  );
}
```

---

## Common Issue Diagnosis

| Issue | Possible Cause | Solution |
|-------|----------------|----------|
| Dropdown menu is obscured | Using hardcoded low z-index | Use `Z_INDEX.DROPDOWN` instead |
| Dialog is obscured by settings window | Not using `nested` level | Add `zIndexLevel="nested"` |
| Select penetrates Dialog | Select z-index too high | Verify correct use of `Z_INDEX.DROPDOWN` |
| Tooltip is obscured by modal window | Tooltip z-index not high enough | Use `Z_INDEX.TOOLTIP` (100) |

---

## Notes for Adding New Components

### 1. Assess Component Type

Determine which layer the component belongs to:

- Regular popup elements (dropdown menus, popover cards) → `DROPDOWN`
- Modal dialogs → `MODAL_CONTENT` or `NESTED_MODAL_CONTENT`
- Tooltip info → `TOOLTIP`
- System notifications → `TOAST`

### 2. Expose z-index Configuration in API Design

```typescript
interface MyComponentProps {
  // Allow external override, but provide a reasonable default
  zIndex?: number;
}

function MyComponent({ zIndex = Z_INDEX.DROPDOWN }: MyComponentProps) {
  return (
    <div style={{ zIndex }}>
      {/* Content */}
    </div>
  );
}
```

### 3. Avoid Creating New Layers

Unless there is a compelling reason, **do not** add new z-index tokens. The existing layer hierarchy covers the vast majority of scenarios.

---

## Code Review Checklist

When reviewing code, ensure:

- [ ] All `z-index` usage comes from `Z_INDEX` tokens
- [ ] Dialog components use `zIndexLevel="nested"` in nested scenarios
- [ ] No hardcoded values (e.g., `z-index: 9999`)
- [ ] Component documentation states the default z-index level used

---

## Related Documents

- [Design System](./design-system)
- [Component Guidelines](./component-guidelines)

---

*This document describes the z-index layer management specification for LingShu.*
