---
title: "Settings Page Tab Design Proposal"
sidebar_label: "Settings Page Tab Design Proposal"
---

# Settings Page Tab Design Proposal

## Background

The current settings page (Cmd+,) is in modal window form, preventing users from seeing main interface effects in real-time while adjusting settings. This proposal converts the settings page to a Tab page in the main content area to improve user experience.

## Design Goals

- Settings page as a view in the main content area, alongside Agent/Files/Terminal/Source Control
- Bottom-left settings icon remains in place as the entry point to settings page
- Clicking settings icon or Cmd+, switches to settings page, top tabs show unfocused state
- Support toggle behavior: clicking settings icon or Cmd+, again returns to previous view
- Maintain internal layout of settings page unchanged

## Implementation Proposal: Extend Existing Tab State

### 1. State Management

**Extend Tab Type**
```typescript
type ActiveTab = 'agent' | 'files' | 'terminal' | 'git' | 'settings'
```

**New State**
```typescript
previousTab: ActiveTab | null  // Record the active tab before entering settings
```

**State Switching Logic**
```
Click settings icon or Cmd+,:
  if activeTab === 'settings':
    activeTab = previousTab || 'agent'  // Return to previous view
    previousTab = null
  else:
    previousTab = activeTab  // Remember current position
    activeTab = 'settings'

Click any top tab:
  activeTab = clicked tab
  previousTab = null
```

### 2. UI Component Modifications

**Top Tab Component**
- When `activeTab === 'settings'`, all tabs show unfocused style
- Unfocused style: reduced opacity, lighter text color, no highlight underline
- Clicking any tab switches normally

**Bottom-left Settings Icon**
- When `activeTab === 'settings'`, icon is highlighted or has background color
- Click event changed to call toggle logic

**Main Content Area**
- Render corresponding content based on `activeTab`
- When `activeTab === 'settings'`, render settings page component

**Cmd+, Shortcut**
- Changed from opening modal to calling toggle settings page logic

### 3. File Modification List

| File | Modification Content |
|------|---------------------|
| `ActionPanel.tsx` or related state management | Extend Tab type, add `previousTab` state and toggle logic |
| Top tab component | Add unfocused style judgment |
| Bottom-left settings icon component | Add active style, modify click event |
| `useAppKeyboardShortcuts.ts` | Cmd+, changed to call toggle function |
| Main content area render logic | Add `settings` case |
| `SettingsDialog.tsx` | Extract internal content as `SettingsContent` component |

### 4. Edge Cases

- At app startup, `previousTab` initially `null`
- Default fallback to `agent` panel
- Modal-related code can be deprecated
