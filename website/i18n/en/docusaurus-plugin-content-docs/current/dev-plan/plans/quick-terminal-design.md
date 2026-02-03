---
title: "Quick Terminal Design Document"
sidebar_label: "Quick Terminal Design Document"
---

# Quick Terminal Design Document

**Date**: 2026-01-28
**Status**: Design Phase
**Author**: Claude Code

## Overview

Add Quick Terminal functionality to Agent Panel, providing a complete independent terminal instance through a draggable floating window. Similar to VSCode's Quick Terminal, but presented as a floating window.

### Core Goals

- Provide full terminal functionality (equivalent to TerminalPanel)
- Quick access to terminal via floating window
- Keep terminal process running when collapsed
- Each worktree has its own independent quick terminal session
- Support dragging button and window position, with user preference memory

## User Requirements

### Functional Requirements

1. **Floating Trigger Button**
   - Located at bottom-right of Agent Panel
   - Draggable with position memory
   - Display terminal running status (process active indicator)

2. **Floating Terminal Window**
   - Draggable title bar to change position
   - Medium size (60vw × 35vh)
   - Default position: bottom center
   - Remember user's dragged position

3. **Session Management**
   - Independent session per worktree
   - Auto-switch to corresponding session when switching worktree
   - Don't destroy process when closing window (just hide)

4. **Status Indicator**
   - Button shows running status (color/dot)
   - No process: hide indicator
   - Process running: green breathing animation
   - Process ended: gray

### Non-functional Requirements

- Share core logic with existing TerminalPanel (reuse `useXterm`)
- Only show when Agent Panel is active
- Support shortcut `Ctrl+\`` to toggle display

## Architecture Design

### Component Structure

```
AgentPanel
├── QuickTerminalButton (floating button, z-30)
└── QuickTerminalModal (terminal window, z-40)
    ├── Title Bar (draggable area)
    │   ├── Terminal icon + title
    │   └── Minimize/Close buttons
    └── ShellTerminal (reuse existing component)
```

### New Components

#### 1. QuickTerminalButton

**File**: `src/renderer/components/chat/QuickTerminalButton.tsx`

**Responsibilities**:
- Render draggable circular floating button
- Display terminal running status indicator
- Handle click event to open Modal
- Persist button position to settings

**Props**:
```typescript
interface QuickTerminalButtonProps {
  isOpen: boolean;           // Is Modal open
  hasRunningProcess: boolean; // Is there a running process
  onClick: () => void;       // Click event
}
```

**Visual Specs**:
- Diameter: 48px
- Background: `bg-primary/90`, hover `bg-primary`
- Icon: `Terminal` (lucide-react)
- Status indicator: 8px dot at top-right
  - Running: `bg-green-500` + breathing animation
  - Ended: `bg-muted-foreground`
- Default position: bottom-right (right: 16px, bottom: 16px)

#### 2. QuickTerminalModal

**File**: `src/renderer/components/chat/QuickTerminalModal.tsx`

**Responsibilities**:
- Render draggable Modal container
- Integrate `ShellTerminal` component
- Handle window dragging and position persistence
- Manage minimize/close behavior

**Props**:
```typescript
interface QuickTerminalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cwd: string;           // Current worktree path
  sessionId?: string;    // Terminal session ID
  onSessionCreate: () => void; // Create session callback
}
```

**Visual Specs**:
- Default size:
  - Width: `60vw` (min: 600px, max: 1200px)
  - Height: `35vh` (min: 300px, max: 600px)
- Title bar height: `h-9` (36px)
- Border: `border border-border rounded-lg shadow-2xl`
- Default position: bottom center, 40px from bottom

#### 3. useDraggable Hook (Optional)

**File**: `src/renderer/hooks/useDraggable.ts`

**Responsibilities**:
- Extract reusable drag logic
- Support boundary constraints
- Auto-persist position to settings

**Interface**:
```typescript
interface UseDraggableOptions {
  initialPosition: { x: number; y: number } | null;
  bounds?: { width: number; height: number }; // Element size
  containerBounds?: DOMRect; // Container bounds
  onPositionChange?: (position: { x: number; y: number }) => void;
}

function useDraggable(options: UseDraggableOptions): {
  position: { x: number; y: number };
  isDragging: boolean;
  dragHandlers: {
    onMouseDown: (e: React.MouseEvent) => void;
  };
}
```

### State Management

#### Extend settings store

**File**: `src/renderer/stores/settings.ts`

```typescript
interface QuickTerminalSettings {
  buttonPosition: { x: number; y: number } | null;
  modalPosition: { x: number; y: number } | null;
  modalSize: { width: number; height: number } | null;
  isOpen: boolean;
}

// Add to SettingsState
quickTerminal: QuickTerminalSettings;
```

**Default values**:
```typescript
quickTerminal: {
  buttonPosition: null, // Use default position (right: 16px, bottom: 16px)
  modalPosition: null,  // Use default position (bottom center)
  modalSize: null,      // Use default size
  isOpen: false,
}
```

#### Extend terminal store

**File**: `src/renderer/stores/terminal.ts`

```typescript
interface TerminalState {
  // ... existing fields
  quickTerminalSessions: Map<string, string>; // worktreePath -> sessionId
}

// Add methods
setQuickTerminalSession: (worktreePath: string, sessionId: string) => void;
getQuickTerminalSession: (worktreePath: string) => string | undefined;
removeQuickTerminalSession: (worktreePath: string) => void;
```

### Integration into AgentPanel

**Modified file**: `src/renderer/components/chat/AgentPanel.tsx`

**Render structure**:
```tsx
<div className="relative h-full w-full">
  {/* Existing content: terminals, session bars, status line */}

  {/* Quick Terminal Button - z-30 */}
  {isActive && (
    <QuickTerminalButton
      isOpen={quickTerminalOpen}
      hasRunningProcess={hasRunningProcess}
      onClick={handleToggleQuickTerminal}
    />
  )}

  {/* Quick Terminal Modal - z-40 */}
  <QuickTerminalModal
    open={quickTerminalOpen}
    onOpenChange={setQuickTerminalOpen}
    cwd={cwd}
    sessionId={currentQuickTerminalSession}
    onSessionCreate={handleCreateQuickTerminalSession}
  />
</div>
```

**Logic handling**:
1. Listen to shortcut `Ctrl+\`` (use existing keybinding system)
2. Manage quick terminal session lifecycle
3. Update `currentQuickTerminalSession` when switching worktree

## Technical Implementation Details

### Drag Implementation

Reference `DraggableSettingsWindow` implementation, using native event handling:

```typescript
const handleMouseDown = (e: React.MouseEvent) => {
  e.preventDefault();
  const startX = e.clientX;
  const startY = e.clientY;

  const handleMouseMove = (moveEvent: MouseEvent) => {
    const deltaX = moveEvent.clientX - startX;
    const deltaY = moveEvent.clientY - startY;

    // Calculate new position (with boundary constraints)
    const newX = clamp(position.x + deltaX, minX, maxX);
    const newY = clamp(position.y + deltaY, minY, maxY);

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    // Persist position
    savePosition(position);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
};
```

**Boundary constraints**:
- Button: Completely within Agent Panel
- Modal: At least 50% of title bar visible (allow dragging back)

### Session Management

**Initialization flow**:
1. User opens Quick Terminal
2. Check `quickTerminalSessions.get(currentWorktreePath)`
3. If no session:
   - Call `window.electronAPI.terminal.create({ cwd, ... })`
   - Store sessionId: `quickTerminalSessions.set(currentWorktreePath, sessionId)`
4. Render `ShellTerminal` with sessionId

**Worktree switching**:
```typescript
useEffect(() => {
  const sessionId = getQuickTerminalSession(cwd);
  setCurrentQuickTerminalSession(sessionId);
}, [cwd]);
```

**Session cleanup**:
- On Modal close: just hide, don't destroy
- Provide explicit "terminate process" button (optional):
  - Call `window.electronAPI.terminal.destroy(sessionId)`
  - Remove from `quickTerminalSessions`

### Shortcut Support

**Modified file**: `src/renderer/components/settings/KeybindingsSettings.tsx`

```typescript
// Add to keybindings configuration
{
  id: 'toggleQuickTerminal',
  label: 'Toggle Quick Terminal',
  category: 'terminal',
  default: 'Ctrl+`',
}
```

**Listen in AgentPanel**:
```typescript
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (matchesKeybinding(e, keybindings.toggleQuickTerminal)) {
      e.preventDefault();
      toggleQuickTerminal();
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [keybindings, toggleQuickTerminal]);
```

## Edge Case Handling

### 1. Window Resize

**Problem**: Saved position may be out of bounds after user resizes window

**Solution**:
```typescript
useEffect(() => {
  const handleResize = () => {
    // Recalculate bounds, adjust position
    const newPosition = clampPositionToBounds(savedPosition, newBounds);
    if (newPosition !== savedPosition) {
      updatePosition(newPosition);
    }
  };

  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, [savedPosition]);
```

### 2. PTY Creation Failure

**Problem**: Terminal process fails to start

**Solution**:
- Display error message in Modal
- Provide "Retry" button
- Log error to console

### 3. Session Conflict

**Problem**: Same worktree opened in multiple windows

**Solution**:
- Won't happen under current architecture (single window app)
- For future multi-window support, need to add session locking mechanism

### 4. Empty State

**Problem**: No session on first open

**Solution**:
- Auto-create session
- Show loading state (spinner)
- Auto-activate after creation

## Implementation Plan

### Phase 1: Basic Infrastructure (Core Functionality)

**Goal**: Basically usable Quick Terminal

**Tasks**:
1. Extend `settings.ts` to add `quickTerminal` configuration
2. Extend `terminal.ts` to add `quickTerminalSessions` management
3. Create `QuickTerminalModal` component (fixed position, fixed size)
4. Create `QuickTerminalButton` component (fixed position)
5. Integrate into `AgentPanel.tsx`

**Acceptance Criteria**:
- Click button can open/close Modal
- Terminal works normally in Modal
- Terminal process keeps running after closing Modal
- Reopening can restore to previous session

### Phase 2: Drag Capability

**Goal**: Support custom positions

**Tasks**:
1. Implement `useDraggable` hook (optional)
2. Add drag functionality to `QuickTerminalButton`
3. Add drag functionality to `QuickTerminalModal`
4. Implement position persistence

**Acceptance Criteria**:
- Button is draggable, position is saved
- Modal can be dragged by title bar, position is saved
- Position persists after app refresh
- Position auto-adjusts to valid range after window resize

### Phase 3: Enhanced Features

**Goal**: Improve user experience

**Tasks**:
1. Implement status indicator (process running detection)
2. Add shortcut support (`Ctrl+\``)
3. Handle edge cases (resize, creation failure, etc.)
4. Add animation effects (Modal open/close, status indicator breathing)

**Acceptance Criteria**:
- Button correctly shows terminal running status
- Shortcut can toggle Modal normally
- Edge cases handled correctly
- Animations are smooth and natural

## File List

### New Files

- `src/renderer/components/chat/QuickTerminalButton.tsx` - Floating button component
- `src/renderer/components/chat/QuickTerminalModal.tsx` - Terminal window component
- `src/renderer/hooks/useDraggable.ts` (optional) - Drag logic hook

### Modified Files

- `src/renderer/stores/settings.ts` - Add quickTerminal configuration
- `src/renderer/stores/terminal.ts` - Add quickTerminalSessions management
- `src/renderer/components/chat/AgentPanel.tsx` - Integrate Quick Terminal
- `src/renderer/components/settings/KeybindingsSettings.tsx` - Add shortcut configuration

## Design Principles Adherence

### COSS UI Component Library

- Use `@coss/ui` `Button` component
- Modal based on `@base-ui/react/dialog` wrapper
- Icons use `lucide-react`

### Color System

- Button: `bg-primary`, `text-primary-foreground`
- Status indicator: `bg-green-500` (running), `bg-muted-foreground` (ended)
- Modal border: `border-border`

### Spacing and Dimensions

- Title bar height: `h-9` (consistent with Tab bar)
- Button spacing: `gap-2`
- Border radius: `rounded-lg`

### Animation

- Use `framer-motion` (already wrapped in `src/renderer/lib/motion.ts`)
- Modal open/close: `fadeIn`/`fadeOut` + `scaleIn`/`scaleOut`
- Status indicator: CSS `animate-pulse` (breathing effect)

## Future Extensions

### Optional Features (Not Implementing This Time)

1. **Window Size Adjustment**
   - Support dragging borders/corners to resize
   - Remember user custom size

2. **Multi-tab Support**
   - Manage multiple terminal sessions in same Modal
   - Similar to TerminalPanel's grouping feature

3. **Preset Layouts**
   - Provide several common position/size presets
   - Quick layout switching

4. **Global Quick Terminal**
   - Cross-worktree global terminal option
   - User can choose independent session or global shared

## References

- Existing implementation: `src/renderer/components/terminal/TerminalPanel.tsx`
- Drag reference: `src/renderer/components/settings/DraggableSettingsWindow.tsx`
- Modal reference: `src/renderer/components/source-control/CodeReviewModal.tsx`
- Design system: `website/docs/ui/design-system.md`
