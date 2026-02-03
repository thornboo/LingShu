---
title: "Claude Code Status Line Integration Design"
sidebar_label: "Claude Code Status Line Integration Design"
---

# Claude Code Status Line Integration Design

## Overview

Display Claude Code's real-time status information (model, context usage, cost, etc.) at the bottom of each Agent Group, with user-configurable display fields.

## Data Flow

```
Claude Code CLI
  → statusLine command (enso-statusline.sh)
  → HTTP POST /status-line
  → ClaudeIdeBridge
  → IPC: AGENT_STATUS_UPDATE
  → agentStatus store
  → StatusLine component
```

## Session Association

The application passes its own session ID to Claude Code via the `--session-id` parameter, so both share the same session_id and can be matched directly.

## Implementation Details

### 1. Status Line Script

**Location**: `~/.claude/hooks/enso-statusline.sh`

```bash
#!/bin/bash
input=$(cat)
PORT=$(ls ~/.claude/ide/*.lock 2>/dev/null | head -1 | xargs -I{} basename {} .lock)
[ -z "$PORT" ] && exit 0
curl -s -X POST "http://127.0.0.1:$PORT/status-line" \
  -H "Content-Type: application/json" \
  -d "$input" >/dev/null 2>&1
echo ""
```

**How it works**:
- Receives JSON stdin from Claude Code
- Forwards to application's HTTP endpoint
- Returns empty line (doesn't override Claude Code's native status line)

### 2. Claude Settings Configuration

**Location**: `~/.claude/settings.json`

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/hooks/enso-statusline.sh"
  }
}
```

### 3. Backend Extension (ClaudeIdeBridge.ts)

Add `/status-line` POST endpoint:

```typescript
if (req.method === 'POST' && req.url === '/status-line') {
  let body = '';
  req.on('data', (chunk) => { body += chunk.toString(); });
  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      const sessionId = data.session_id;
      if (sessionId) {
        for (const window of BrowserWindow.getAllWindows()) {
          if (!window.isDestroyed()) {
            window.webContents.send(IPC_CHANNELS.AGENT_STATUS_UPDATE, {
              sessionId,
              model: data.model,
              contextWindow: data.context_window,
              cost: data.cost,
              workspace: data.workspace,
            });
          }
        }
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true }));
    } catch {
      res.writeHead(400);
      res.end();
    }
  });
  return;
}
```

### 4. IPC Channel

New: `AGENT_STATUS_UPDATE: 'agent:status:update'`

### 5. Frontend Data Store

**File**: `src/renderer/stores/agentStatus.ts`

```typescript
interface StatusData {
  model: {
    id: string;
    displayName: string;
  };
  contextWindow: {
    totalInputTokens: number;
    totalOutputTokens: number;
    contextWindowSize: number;
    currentUsage: {
      inputTokens: number;
      outputTokens: number;
      cacheCreationInputTokens: number;
      cacheReadInputTokens: number;
    } | null;
  };
  cost: {
    totalCostUsd: number;
    totalDurationMs: number;
    totalLinesAdded: number;
    totalLinesRemoved: number;
  };
  updatedAt: number;
}

interface AgentStatusStore {
  statuses: Record<string, StatusData>;  // key: sessionId
  updateStatus: (sessionId: string, data: Partial<StatusData>) => void;
  clearStatus: (sessionId: string) => void;
}
```

### 6. StatusLine Component

**File**: `src/renderer/components/chat/StatusLine.tsx`

**Props**:
```typescript
interface StatusLineProps {
  sessionId: string | null;
}
```

**Layout**:
```
┌─────────────────────────────────────────────┐
│ [Opus 4.5] · 45% · $0.05 · 2m · +156/-23   │
└─────────────────────────────────────────────┘
```

**Styling**:
- Height: `h-6`
- Background: `bg-background/80 backdrop-blur`
- Border: `border-t border-border`
- Text: `text-xs text-muted-foreground`
- No data: display `--` or hide

### 7. AgentPanel Integration

Add StatusLine at the bottom of each group:

```tsx
<div className="flex flex-col h-full">
  <div className="flex-1">{/* terminal area */}</div>
  <StatusLine sessionId={group.activeSessionId} />
</div>
```

### 8. Settings Configuration

**Types**:
```typescript
interface StatusLineSettings {
  enabled: boolean;
  fields: {
    model: boolean;      // Default true
    context: boolean;    // Default true
    cost: boolean;       // Default true
    duration: boolean;   // Default false
    lines: boolean;      // Default false
  };
}
```

**UI**: Add Status Line configuration section in Settings, using checkboxes to let users select display fields.

### 9. Configuration Backup and Restore

**Backup location**: `{app.getPath('userData')}/claude-statusline-backup.json`

**Data structure**:
```typescript
{
  originalConfig: StatusLineConfig | null,  // null means no original config
  backupTime: string,
}
```

**Enable flow**:
1. Read existing statusLine config from `~/.claude/settings.json`
2. Backup to `{userData}/claude-statusline-backup.json`
3. Create script `~/.claude/hooks/enso-statusline.sh`
4. Write our statusLine config

**Disable flow**:
1. Read backup file
2. Restore original config to `~/.claude/settings.json` (or remove statusLine field)
3. Delete backup file
4. Delete script

### 10. Hook Management Functions

**File**: `src/main/services/claude/ClaudeHookManager.ts`

```typescript
export function ensureStatusLineHook(): boolean
export function removeStatusLineHook(): boolean
export function isStatusLineHookInstalled(): boolean
```

## File List

| File | Operation |
|------|-----------|
| `src/main/services/claude/ClaudeIdeBridge.ts` | Add `/status-line` endpoint |
| `src/main/services/claude/ClaudeHookManager.ts` | Add statusline hook management |
| `src/shared/types/ipc.ts` | Add `AGENT_STATUS_UPDATE` |
| `src/preload/index.ts` | Add IPC listener |
| `src/renderer/stores/agentStatus.ts` | New |
| `src/renderer/components/chat/StatusLine.tsx` | New |
| `src/renderer/components/chat/AgentPanel.tsx` | Integrate StatusLine |
| `src/renderer/stores/settings.ts` | Add statusLineSettings |
| Settings UI | Add configuration panel |
