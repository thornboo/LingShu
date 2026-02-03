# RENDERER PROCESS

React 19 frontend. State management (Zustand), UI components (@coss/ui), terminal (xterm.js).

## STRUCTURE

```
renderer/
├── index.tsx          # Entry (QueryClient, ToastProvider)
├── App.tsx            # Root component (1141 lines, core state logic)
├── App/               # App-related utilities
│   ├── constants.ts   # Type definitions (Repository, TabId)
│   ├── storage.ts     # localStorage persistence
│   └── use*.ts        # App-level hooks
├── components/        # UI components (organized by domain)
│   ├── ui/            # @coss/ui base components (52 files)
│   ├── layout/        # Layout components (Sidebar, MainContent)
│   ├── terminal/      # Terminal components
│   ├── chat/          # AI conversation components
│   ├── files/         # File tree + editor
│   ├── git/           # Git operation UI
│   ├── source-control/# Source control panel
│   ├── worktree/      # Worktree management
│   └── settings/      # Settings panel
├── stores/            # Zustand stores (14 files)
│   ├── settings.ts    # Global settings (37KB, most complex)
│   ├── editor.ts      # Editor state
│   └── ...
├── hooks/             # React hooks (14 files)
│   ├── useXterm.ts    # xterm.js integration (26KB)
│   ├── useFileTree.ts # File tree logic (13KB)
│   └── ...
├── lib/               # Utility functions
└── styles/            # CSS (globals.css contains Tailwind 4 theme)
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| Global state | `stores/settings.ts` | **Large file**, understand structure before modifying |
| New UI components | `components/ui/` | First check if @coss/ui already has it |
| Feature components | `components/<domain>/` | Organized by domain |
| Terminal logic | `hooks/useXterm.ts` | xterm.js config + theme sync |
| File operations | `hooks/useFileTree.ts` + `hooks/useEditor.ts` | |
| IPC calls | `window.electronAPI.<domain>.*` | Types in `@shared/types/ipc.ts` |

## CONVENTIONS

### Component Structure
```tsx
// components/<domain>/ComponentName.tsx
export function ComponentName({ prop }: Props) {
  // hook calls
  // event handlers
  // JSX
}

// Export in components/<domain>/index.ts
export { ComponentName } from './ComponentName';
```

### Zustand Store Pattern
```typescript
// stores/example.ts
interface ExampleState {
  value: string;
  setValue: (v: string) => void;
}

export const useExampleStore = create<ExampleState>()((set) => ({
  value: '',
  setValue: (v) => set({ value: v }),
}));
```

### Style Rules (website/docs/ui/design-system.md)
```tsx
// Colors - use CSS variables
className="text-primary bg-accent text-muted-foreground"

// Dimensions
className="h-9"  // Tab
className="h-7"  // Tree node
className="h-6"  // Small button

// Truncation
className="min-w-0 flex-1 truncate"  // Text
className="shrink-0"                  // Fixed element
```

## ANTI-PATTERNS

- **Directly writing UI components** — Must first check `components/ui/` and @coss/ui
- **Hardcoded colors** — Use Tailwind CSS variables (`text-primary` not `text-blue-500`)
- **Non-responsive spacing** — Use `gap-1/2/3`, not fixed pixels
- **Ignoring min-w-0** — Flexbox truncation requires it

## NOTES

- `App.tsx` 1141 lines, core state management here, **modify with caution**
- `settings.ts` 37KB — Contains all user settings logic
- `useXterm.ts` 26KB — Most complex hook for terminal integration
- Monaco Editor themes dynamically generated from Ghostty themes
- React Query used for async data (worktree list, git branches)
