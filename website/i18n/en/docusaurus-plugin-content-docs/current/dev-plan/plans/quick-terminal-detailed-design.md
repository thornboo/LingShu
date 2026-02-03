---
title: "Quick Terminal Implementation Plan"
sidebar_label: "Quick Terminal Implementation Plan"
---

# Quick Terminal Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal**: Add draggable floating Quick Terminal functionality to Agent Panel, providing a complete independent terminal instance.

**Architecture**:
- Based on existing `ShellTerminal` component to reuse terminal core capabilities
- Use `@base-ui/react/dialog` as Modal foundation
- Reference `DraggableSettingsWindow` to implement drag logic
- Extend settings and terminal stores to manage state

**Tech Stack**: React, Zustand, framer-motion, @base-ui/react, xterm.js

---

## Phase 1: Basic Infrastructure (Core Functionality)

### Task 1: Extend Settings Store

**Goal**: Add Quick Terminal configuration items to settings store

**Files**:
- Modify: `src/renderer/stores/settings.ts`

**Step 1: Add QuickTerminal type definition**

In the type definition area of `settings.ts` (around line 154), add:

```typescript
// Quick Terminal settings
export interface QuickTerminalSettings {
  buttonPosition: { x: number; y: number } | null;
  modalPosition: { x: number; y: number } | null;
  modalSize: { width: number; height: number } | null;
  isOpen: boolean;
}
```

**Step 2: Add to SettingsState interface**

In the `SettingsState` interface (around line 483), add field:

```typescript
interface SettingsState {
  // ... existing fields
  quickTerminal: QuickTerminalSettings;

  // ... existing methods
  setQuickTerminalButtonPosition: (position: { x: number; y: number } | null) => void;
  setQuickTerminalModalPosition: (position: { x: number; y: number } | null) => void;
  setQuickTerminalModalSize: (size: { width: number; height: number } | null) => void;
  setQuickTerminalOpen: (open: boolean) => void;
}
```

**Step 3: Add default values**

When creating `useSettingsStore` (around line 620), add default values:

```typescript
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // ... existing default values
      quickTerminal: {
        buttonPosition: null,
        modalPosition: null,
        modalSize: null,
        isOpen: false,
      },
```

**Step 4: Implement setter methods**

At the end of store implementation (around line 900), add methods:

```typescript
      setQuickTerminalButtonPosition: (position) =>
        set((state) => ({
          quickTerminal: { ...state.quickTerminal, buttonPosition: position },
        })),
      setQuickTerminalModalPosition: (position) =>
        set((state) => ({
          quickTerminal: { ...state.quickTerminal, modalPosition: position },
        })),
      setQuickTerminalModalSize: (size) =>
        set((state) => ({
          quickTerminal: { ...state.quickTerminal, modalSize: size },
        })),
      setQuickTerminalOpen: (open) =>
        set((state) => ({
          quickTerminal: { ...state.quickTerminal, isOpen: open },
        })),
```

**Step 5: Commit**

```bash
cd /Users/j3n5en/ensoai/workspaces/EnsoAI/quick-terminal
git add src/renderer/stores/settings.ts
git commit -m "feat(store): add Quick Terminal configuration to settings store"
```

---

### Task 2: Extend Terminal Store

**Goal**: Add Quick Terminal session management to terminal store

**Files**:
- Modify: `src/renderer/stores/terminal.ts`

**Step 1: Add quickTerminalSessions field**

In `TerminalState` interface (around line 4), add:

```typescript
interface TerminalState {
  sessions: TerminalSession[];
  activeSessionId: string | null;
  quickTerminalSessions: Map<string, string>; // worktreePath -> sessionId

  addSession: (session: TerminalSession) => void;
  removeSession: (id: string) => void;
  setActiveSession: (id: string | null) => void;
  updateSession: (id: string, updates: Partial<TerminalSession>) => void;
  syncSessions: (sessions: TerminalSession[]) => void;

  // Quick Terminal session management
  setQuickTerminalSession: (worktreePath: string, sessionId: string) => void;
  getQuickTerminalSession: (worktreePath: string) => string | undefined;
  removeQuickTerminalSession: (worktreePath: string) => void;
}
```

**Step 2: Initialize quickTerminalSessions**

When creating store (around line 15), add initial value:

```typescript
export const useTerminalStore = create<TerminalState>((set, get) => ({
  sessions: [],
  activeSessionId: null,
  quickTerminalSessions: new Map(),
```

**Step 3: Implement Quick Terminal session methods**

At end of store, add method implementations:

```typescript
  syncSessions: (sessions) => set({ sessions }),

  setQuickTerminalSession: (worktreePath, sessionId) =>
    set((state) => {
      const newMap = new Map(state.quickTerminalSessions);
      newMap.set(worktreePath, sessionId);
      return { quickTerminalSessions: newMap };
    }),
  getQuickTerminalSession: (worktreePath) => {
    const state = get();
    return state.quickTerminalSessions.get(worktreePath);
  },
  removeQuickTerminalSession: (worktreePath) =>
    set((state) => {
      const newMap = new Map(state.quickTerminalSessions);
      newMap.delete(worktreePath);
      return { quickTerminalSessions: newMap };
    }),
}));
```

**Step 4: Commit**

```bash
git add src/renderer/stores/terminal.ts
git commit -m "feat(store): add Quick Terminal session management to terminal store"
```

---

### Task 3: Create QuickTerminalButton Component (Fixed Position)

**Goal**: Create floating button component (Phase 1 uses fixed position)

**Files**:
- Create: `src/renderer/components/chat/QuickTerminalButton.tsx`

**Step 1: Create basic component file**

```typescript
import { Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickTerminalButtonProps {
  isOpen: boolean;
  hasRunningProcess: boolean;
  onClick: () => void;
}

export function QuickTerminalButton({
  isOpen,
  hasRunningProcess,
  onClick,
}: QuickTerminalButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'fixed z-30 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all',
        'bg-primary/90 text-primary-foreground hover:bg-primary hover:scale-105 active:scale-95',
        isOpen && 'opacity-50'
      )}
      style={{
        right: '16px',
        bottom: '16px',
      }}
      title="Quick Terminal (Ctrl+`)"
    >
      <Terminal className="h-5 w-5" />

      {/* Status indicator - hidden for now, implementing in Phase 3 */}
      {hasRunningProcess && (
        <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      )}
    </button>
  );
}
```

**Step 2: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalButton.tsx
git commit -m "feat(ui): create QuickTerminalButton floating button component"
```

---

### Task 4: Create QuickTerminalModal Component (Fixed Position)

**Goal**: Create Modal container component (Phase 1 uses fixed position and size)

**Files**:
- Create: `src/renderer/components/chat/QuickTerminalModal.tsx`

**Step 1: Create basic Modal component**

```typescript
import { Dialog, DialogPopup } from '@/components/ui/dialog';
import { Minimize2, X, Terminal as TerminalIcon } from 'lucide-react';
import { ShellTerminal } from '@/components/terminal/ShellTerminal';
import { cn } from '@/lib/utils';

interface QuickTerminalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cwd: string;
}

export function QuickTerminalModal({
  open,
  onOpenChange,
  cwd,
}: QuickTerminalModalProps) {
  // Default size and position (Phase 1 fixed values)
  const modalWidth = Math.min(Math.max(window.innerWidth * 0.6, 600), 1200);
  const modalHeight = Math.min(Math.max(window.innerHeight * 0.35, 300), 600);
  const modalLeft = (window.innerWidth - modalWidth) / 2;
  const modalBottom = 40;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPopup
        className="!max-w-none !rounded-lg"
        showCloseButton={false}
        showBackdrop={false}
        style={{
          position: 'fixed',
          left: `${modalLeft}px`,
          bottom: `${modalBottom}px`,
          width: `${modalWidth}px`,
          height: `${modalHeight}px`,
          top: 'auto',
          transform: 'none',
        }}
      >
        {/* Title Bar */}
        <div className="flex items-center justify-between h-9 px-3 border-b bg-muted/30 rounded-t-lg select-none">
          <div className="flex items-center gap-2 text-sm font-medium">
            <TerminalIcon className="h-4 w-4" />
            <span>Quick Terminal</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
              title="Minimize (Esc)"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
              title="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Terminal Content Area */}
        <div className="flex-1 min-h-0">
          {open && <ShellTerminal cwd={cwd} isActive={open} />}
        </div>
      </DialogPopup>
    </Dialog>
  );
}
```

**Step 2: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalModal.tsx
git commit -m "feat(ui): create QuickTerminalModal floating terminal window component"
```

---

### Task 5: Integrate into AgentPanel

**Goal**: Integrate Quick Terminal components into AgentPanel

**Files**:
- Modify: `src/renderer/components/chat/AgentPanel.tsx`

**Step 1: Import components and hooks**

In the import area at top of file (around lines 1-26), add:

```typescript
import { QuickTerminalButton } from './QuickTerminalButton';
import { QuickTerminalModal } from './QuickTerminalModal';
```

**Step 2: Get Quick Terminal state**

Inside `AgentPanel` component, after `useSettingsStore` call (around lines 114-123), add:

```typescript
  const quickTerminalOpen = useSettingsStore((s) => s.quickTerminal.isOpen);
  const setQuickTerminalOpen = useSettingsStore((s) => s.setQuickTerminalOpen);
```

**Step 3: Add toggle handler function**

Inside the component, after state declarations, add:

```typescript
  const handleToggleQuickTerminal = useCallback(() => {
    setQuickTerminalOpen(!quickTerminalOpen);
  }, [quickTerminalOpen, setQuickTerminalOpen]);
```

**Step 4: Render Quick Terminal components**

In the returned JSX, after StatusLine (around line 1270), add:

```typescript
      {/* Quick Terminal - Only show when Agent Panel is active */}
      {isActive && (
        <>
          <QuickTerminalButton
            isOpen={quickTerminalOpen}
            hasRunningProcess={false} // Implementing in Phase 3
            onClick={handleToggleQuickTerminal}
          />
          <QuickTerminalModal
            open={quickTerminalOpen}
            onOpenChange={setQuickTerminalOpen}
            cwd={cwd}
          />
        </>
      )}
    </div>
  );
}
```

**Step 5: Verify integration**

Run dev server to verify:
```bash
npm run dev
```

Expected behavior:
- Floating button shows at bottom-right of Agent Panel
- Clicking button opens/closes Modal
- Terminal displays in Modal
- ESC key closes Modal

**Step 6: Commit**

```bash
git add src/renderer/components/chat/AgentPanel.tsx
git commit -m "feat(agent): integrate Quick Terminal into AgentPanel"
```

---

## Phase 2: Drag Capability

### Task 6: Create useDraggable Hook

**Goal**: Extract reusable drag logic

**Files**:
- Create: `src/renderer/hooks/useDraggable.ts`

**Step 1: Create hook file**

```typescript
import { useCallback, useEffect, useRef, useState } from 'react';

interface UseDraggableOptions {
  initialPosition: { x: number; y: number } | null;
  bounds?: { width: number; height: number }; // Element size
  containerBounds?: { width: number; height: number }; // Container size (default window)
  minVisibleArea?: { x: number; y: number }; // Minimum visible area
  onPositionChange?: (position: { x: number; y: number }) => void;
}

export function useDraggable({
  initialPosition,
  bounds = { width: 0, height: 0 },
  containerBounds,
  minVisibleArea = { x: 32, y: 32 },
  onPositionChange,
}: UseDraggableOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(initialPosition || { x: 0, y: 0 });
  const dragStartPos = useRef({ x: 0, y: 0 });

  // Calculate boundary constraints
  const clampPosition = useCallback(
    (pos: { x: number; y: number }) => {
      const container = containerBounds || {
        width: window.innerWidth,
        height: window.innerHeight,
      };

      const minX = -bounds.width + minVisibleArea.x;
      const maxX = container.width - minVisibleArea.x;
      const minY = 0;
      const maxY = container.height - minVisibleArea.y;

      return {
        x: Math.max(minX, Math.min(pos.x, maxX)),
        y: Math.max(minY, Math.min(pos.y, maxY)),
      };
    },
    [bounds, containerBounds, minVisibleArea]
  );

  // Initialize position (center or use saved position)
  useEffect(() => {
    if (initialPosition) {
      setPosition(clampPosition(initialPosition));
    } else {
      // Default center
      const container = containerBounds || {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const centered = {
        x: (container.width - bounds.width) / 2,
        y: (container.height - bounds.height) / 2,
      };
      setPosition(clampPosition(centered));
    }
  }, [initialPosition, bounds, containerBounds, clampPosition]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      dragStartPos.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    },
    [position]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;

      const newPos = {
        x: e.clientX - dragStartPos.current.x,
        y: e.clientY - dragStartPos.current.y,
      };

      setPosition(clampPosition(newPos));
    },
    [isDragging, clampPosition]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onPositionChange?.(position);
    }
  }, [isDragging, position, onPositionChange]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return {
    position,
    isDragging,
    dragHandlers: {
      onMouseDown: handleMouseDown,
    },
  };
}
```

**Step 2: Commit**

```bash
git add src/renderer/hooks/useDraggable.ts
git commit -m "feat(hook): create useDraggable reusable drag hook"
```

---

### Task 7: Add Drag Functionality to QuickTerminalButton

**Goal**: Make button draggable and save position

**Files**:
- Modify: `src/renderer/components/chat/QuickTerminalButton.tsx`

**Step 1: Import hook and settings**

```typescript
import { Terminal } from 'lucide-react';
import { useSettingsStore } from '@/stores/settings';
import { useDraggable } from '@/hooks/useDraggable';
import { cn } from '@/lib/utils';
```

**Step 2: Use useDraggable hook**

Inside the component, add:

```typescript
export function QuickTerminalButton({
  isOpen,
  hasRunningProcess,
  onClick,
}: QuickTerminalButtonProps) {
  const buttonPosition = useSettingsStore((s) => s.quickTerminal.buttonPosition);
  const setButtonPosition = useSettingsStore((s) => s.setQuickTerminalButtonPosition);

  const BUTTON_SIZE = 48;

  const { position, isDragging, dragHandlers } = useDraggable({
    initialPosition: buttonPosition || { x: window.innerWidth - BUTTON_SIZE - 16, y: window.innerHeight - BUTTON_SIZE - 16 },
    bounds: { width: BUTTON_SIZE, height: BUTTON_SIZE },
    onPositionChange: setButtonPosition,
  });

  const handleClick = (e: React.MouseEvent) => {
    // Don't trigger click if just dragged
    if (isDragging) {
      e.stopPropagation();
      return;
    }
    onClick();
  };
```

**Step 3: Update render logic**

```typescript
  return (
    <button
      type="button"
      onClick={handleClick}
      {...dragHandlers}
      className={cn(
        'fixed z-30 flex items-center justify-center rounded-full shadow-lg transition-all',
        'bg-primary/90 text-primary-foreground hover:bg-primary hover:scale-105 active:scale-95',
        isDragging && 'cursor-grabbing opacity-70',
        !isDragging && 'cursor-grab',
        isOpen && 'opacity-50'
      )}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${BUTTON_SIZE}px`,
        height: `${BUTTON_SIZE}px`,
      }}
      title="Quick Terminal (Ctrl+`)"
    >
      <Terminal className="h-5 w-5" />

      {hasRunningProcess && (
        <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      )}
    </button>
  );
}
```

**Step 4: Verify drag**

Run and test:
```bash
npm run dev
```

Expected behavior:
- Button is draggable
- Position is saved after drag
- Position persists after refresh
- Boundary constraints work correctly

**Step 5: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalButton.tsx
git commit -m "feat(ui): add drag functionality to QuickTerminalButton"
```

---

### Task 8: Add Drag Functionality to QuickTerminalModal

**Goal**: Make Modal draggable via title bar and save position

**Files**:
- Modify: `src/renderer/components/chat/QuickTerminalModal.tsx`

**Step 1: Import hook and settings**

```typescript
import { Dialog, DialogPopup } from '@/components/ui/dialog';
import { Minimize2, X, Terminal as TerminalIcon } from 'lucide-react';
import { ShellTerminal } from '@/components/terminal/ShellTerminal';
import { useSettingsStore } from '@/stores/settings';
import { useDraggable } from '@/hooks/useDraggable';
import { cn } from '@/lib/utils';
import { useMemo } from 'react';
```

**Step 2: Calculate Modal size and use useDraggable**

```typescript
export function QuickTerminalModal({
  open,
  onOpenChange,
  cwd,
}: QuickTerminalModalProps) {
  const modalPosition = useSettingsStore((s) => s.quickTerminal.modalPosition);
  const setModalPosition = useSettingsStore((s) => s.setQuickTerminalModalPosition);

  // Calculate default size
  const modalSize = useMemo(() => {
    const width = Math.min(Math.max(window.innerWidth * 0.6, 600), 1200);
    const height = Math.min(Math.max(window.innerHeight * 0.35, 300), 600);
    return { width, height };
  }, []);

  // Calculate default position (bottom center)
  const defaultPosition = useMemo(() => {
    const left = (window.innerWidth - modalSize.width) / 2;
    const top = window.innerHeight - modalSize.height - 40;
    return { x: left, y: top };
  }, [modalSize]);

  const { position, isDragging, dragHandlers } = useDraggable({
    initialPosition: modalPosition || defaultPosition,
    bounds: modalSize,
    minVisibleArea: { x: 50, y: 32 }, // Ensure at least 50% of title bar visible
    onPositionChange: setModalPosition,
  });
```

**Step 3: Update title bar to be draggable**

```typescript
        {/* Title Bar - Draggable */}
        <div
          {...dragHandlers}
          className={cn(
            'flex items-center justify-between h-9 px-3 border-b bg-muted/30 rounded-t-lg select-none',
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          )}
        >
          <div className="flex items-center gap-2 text-sm font-medium pointer-events-none">
            <TerminalIcon className="h-4 w-4" />
            <span>Quick Terminal</span>
          </div>
          <div className="flex items-center gap-1 pointer-events-auto">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
              title="Minimize (Esc)"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
              title="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
```

**Step 4: Update Modal style to use drag position**

```typescript
      <DialogPopup
        className="!max-w-none !rounded-lg"
        showCloseButton={false}
        showBackdrop={false}
        style={{
          position: 'fixed',
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: `${modalSize.width}px`,
          height: `${modalSize.height}px`,
          transform: 'none',
        }}
      >
```

**Step 5: Verify drag**

Run and test:
```bash
npm run dev
```

Expected behavior:
- Modal can be dragged by title bar
- Buttons work normally (pointer-events-auto)
- Position is saved and restored on reopen
- Boundary constraints correct (title bar always visible)

**Step 6: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalModal.tsx
git commit -m "feat(ui): add drag functionality to QuickTerminalModal"
```

---

## Phase 3: Enhanced Features

### Task 9: Implement Terminal Session Management

**Goal**: Independent quick terminal session per worktree

**Files**:
- Modify: `src/renderer/components/chat/QuickTerminalModal.tsx`
- Modify: `src/renderer/components/chat/AgentPanel.tsx`

**Step 1: Add session management to Modal**

Modify `QuickTerminalModal.tsx`, add props and logic:

```typescript
interface QuickTerminalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cwd: string;
  sessionId?: string;
  onSessionInit: (sessionId: string) => void;
}

export function QuickTerminalModal({
  open,
  onOpenChange,
  cwd,
  sessionId,
  onSessionInit,
}: QuickTerminalModalProps) {
  // ... existing code

  // Terminal initialization callback
  const handleTerminalInit = useCallback((ptyId: string) => {
    onSessionInit?.(ptyId);
  }, [onSessionInit]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* ... */}
        <div className="flex-1 min-h-0">
          {open && (
            <ShellTerminal
              cwd={cwd}
              isActive={open}
              // Pass session initialization callback
              onTitleChange={handleTerminalInit}
            />
          )}
        </div>
      {/* ... */}
    </Dialog>
  );
}
```

**Step 2: Manage sessions in AgentPanel**

Modify `AgentPanel.tsx`, add session management logic:

```typescript
  const { getQuickTerminalSession, setQuickTerminalSession } = useTerminalStore();
  const currentQuickTerminalSession = getQuickTerminalSession(cwd);

  const handleQuickTerminalSessionInit = useCallback(
    (sessionId: string) => {
      if (!currentQuickTerminalSession) {
        setQuickTerminalSession(cwd, sessionId);
      }
    },
    [cwd, currentQuickTerminalSession, setQuickTerminalSession]
  );

  // Update session when worktree switches
  useEffect(() => {
    const sessionId = getQuickTerminalSession(cwd);
    // Handle here if switching to new worktree with session
  }, [cwd, getQuickTerminalSession]);
```

**Step 3: Update QuickTerminalModal call**

```typescript
          <QuickTerminalModal
            open={quickTerminalOpen}
            onOpenChange={setQuickTerminalOpen}
            cwd={cwd}
            sessionId={currentQuickTerminalSession}
            onSessionInit={handleQuickTerminalSessionInit}
          />
```

**Step 4: Verify session management**

Test:
1. Open Quick Terminal, execute commands
2. Close Modal
3. Reopen, verify session persists
4. Switch worktree, verify new worktree has independent session

**Step 5: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalModal.tsx src/renderer/components/chat/AgentPanel.tsx
git commit -m "feat(terminal): implement per-worktree independent quick terminal session management"
```

---

### Task 10: Implement Process Status Detection

**Goal**: Detect if terminal has running process and display status

**Files**:
- Modify: `src/renderer/components/chat/AgentPanel.tsx`

**Step 1: Add process status detection logic**

In `AgentPanel.tsx`, add status detection:

```typescript
  const [hasRunningProcess, setHasRunningProcess] = useState(false);

  // Monitor terminal output status (simplified version, detect activity)
  useEffect(() => {
    if (!currentQuickTerminalSession) {
      setHasRunningProcess(false);
      return;
    }

    // TODO: Implement real process detection logic
    // Can listen to terminal output or use IPC to query process status
    // Temporarily set to false
    setHasRunningProcess(false);
  }, [currentQuickTerminalSession]);
```

**Step 2: Pass status to button**

```typescript
          <QuickTerminalButton
            isOpen={quickTerminalOpen}
            hasRunningProcess={hasRunningProcess}
            onClick={handleToggleQuickTerminal}
          />
```

**Step 3: Verify status display**

Test button status indicator:
- No process: no indicator
- Process running: green breathing animation (pending real detection implementation)

**Step 4: Commit**

```bash
git add src/renderer/components/chat/AgentPanel.tsx
git commit -m "feat(ui): add terminal process status detection infrastructure"
```

---

### Task 11: Add Shortcut Support

**Goal**: Support Ctrl+` shortcut to toggle Quick Terminal

**Files**:
- Modify: `src/renderer/components/chat/AgentPanel.tsx`

**Step 1: Add shortcut listener**

In `AgentPanel`, add shortcut handling:

```typescript
  // Quick Terminal shortcut listener
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+` or Cmd+` (Mac)
      if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        handleToggleQuickTerminal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, handleToggleQuickTerminal]);
```

**Step 2: Verify shortcut**

Test:
1. Press `Ctrl+\`` to open Quick Terminal
2. Press `Ctrl+\`` again to close
3. Ensure only responds when Agent Panel is active

**Step 3: Commit**

```bash
git add src/renderer/components/chat/AgentPanel.tsx
git commit -m "feat(keybinding): add Ctrl+\` shortcut to toggle Quick Terminal"
```

---

### Task 12: Add Window Resize Handling

**Goal**: Auto-adjust position when window size changes to prevent out of bounds

**Files**:
- Modify: `src/renderer/hooks/useDraggable.ts`

**Step 1: Add resize listener**

In `useDraggable` hook, add:

```typescript
  // Revalidate position on window resize
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => clampPosition(prev));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [clampPosition]);
```

**Step 2: Verify resize behavior**

Test:
1. Drag button/Modal to edge
2. Resize window
3. Verify element position auto-adjusts to valid range

**Step 3: Commit**

```bash
git add src/renderer/hooks/useDraggable.ts
git commit -m "feat(hook): add automatic position adjustment on window resize"
```

---

### Task 13: Optimize Animation Effects

**Goal**: Add smooth animations for Modal open/close

**Files**:
- Modify: `src/renderer/components/chat/QuickTerminalModal.tsx`

**Step 1: Add framer-motion animations**

```typescript
import { AnimatePresence, motion } from 'framer-motion';
import { fadeInVariants, scaleInVariants, springFast } from '@/lib/motion';
```

**Step 2: Wrap DialogPopup with animation**

```typescript
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <motion.div
            variants={fadeInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={springFast}
          >
            <DialogPopup
              className="!max-w-none !rounded-lg"
              showCloseButton={false}
              showBackdrop={false}
              style={{
                position: 'fixed',
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${modalSize.width}px`,
                height: `${modalSize.height}px`,
                transform: 'none',
              }}
            >
              {/* Content */}
            </DialogPopup>
          </motion.div>
        )}
      </AnimatePresence>
    </Dialog>
  );
```

**Step 3: Verify animation**

Test that open/close animations are smooth and natural

**Step 4: Commit**

```bash
git add src/renderer/components/chat/QuickTerminalModal.tsx
git commit -m "feat(animation): add open/close animations to Quick Terminal Modal"
```

---

### Task 14: Final Testing and Documentation Update

**Goal**: Comprehensive testing and documentation update

**Step 1: Create test checklist**

Test all features:
- [ ] Button click opens/closes Modal
- [ ] Button is draggable and position is saved
- [ ] Modal is draggable and position is saved
- [ ] Independent session per worktree
- [ ] Terminal keeps running after Modal closes
- [ ] Ctrl+` shortcut works normally
- [ ] Position adjusts correctly after window resize
- [ ] Animations are smooth
- [ ] Boundary constraints work correctly

**Step 2: Fix discovered issues**

Fix bugs based on test results

**Step 3: Update design documentation**

Mark all tasks in implementation plan as completed

**Step 4: Final commit**

```bash
git add -A
git commit -m "feat(quick-terminal): complete Quick Terminal feature implementation

Implemented features:
- Draggable floating button and Modal
- Independent terminal session per worktree
- Position persistence
- Ctrl+\` shortcut support
- Window resize handling
- Smooth animation effects
"
```

---

## Completion Criteria

- All components created and integrated
- Drag functionality works correctly
- Position persistence works correctly
- Session management meets design
- Shortcut responds correctly
- No obvious bugs
- Code meets project standards

## Estimated Time

- Phase 1 (Basic Infrastructure): ~2 hours
- Phase 2 (Drag Capability): ~1.5 hours
- Phase 3 (Enhanced Features): ~1.5 hours
- Total: ~5 hours
