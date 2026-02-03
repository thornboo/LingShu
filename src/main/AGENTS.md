# MAIN PROCESS

Electron main process logic. IPC communication, system services, native module integration.

## STRUCTURE

```
main/
├── index.ts           # App entry (app.whenReady, window management, signal handling)
├── ipc/               # IPC handlers (17 modules)
│   ├── index.ts       # Unified registration + resource cleanup
│   ├── git.ts         # Git operations
│   ├── terminal.ts    # PTY session management
│   ├── agent.ts       # AI Agent control
│   └── ...
├── services/          # Business services
│   ├── claude/        # Claude IDE Bridge (MCP integration)
│   ├── git/           # simple-git wrapper
│   ├── terminal/      # node-pty management
│   └── ...
└── utils/             # Utility functions
```

## WHERE TO LOOK

| Task | File | Notes |
|------|------|-------|
| Add new IPC | `ipc/<domain>.ts` + register in `ipc/index.ts` | Reference `ipc/git.ts` pattern |
| Window lifecycle | `index.ts` | `app.on('window-all-closed')` etc. |
| Menu customization | `services/MenuBuilder.ts` | macOS/Windows difference handling |
| Process cleanup | `ipc/index.ts` → `cleanupAllResources()` | Critical: PTY must await exit |

## CONVENTIONS

### IPC Handler Pattern
```typescript
// ipc/example.ts
export function registerExampleHandlers(): void {
  ipcMain.handle('example:action', async (_, arg: string) => {
    return await doSomething(arg);
  });
}

// Register in ipc/index.ts
registerExampleHandlers();
```

### Resource Cleanup (Critical)
```typescript
// Async cleanup (normal exit)
await cleanupAllResources();

// Sync cleanup (signal interrupt)
cleanupAllResourcesSync();
```

## ANTI-PATTERNS

- **Don't forget IPC registration** — New handlers must be called in `ipc/index.ts`
- **PTY not awaiting exit** — Will cause Node crash, see `destroyAllTerminalsAndWait()`
- **Sync calls to native modules** — `node-pty` operations should be async

## NOTES

- `node-pty` and `@parcel/watcher` are marked as external in `electron.vite.config.ts`
- Claude IDE Bridge communicates with Claude Code CLI via WebSocket
- Auto-update logic is in `services/updater/`
