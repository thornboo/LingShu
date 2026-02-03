import { Minimize2, Terminal as TerminalIcon, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ShellTerminal } from '@/components/terminal/ShellTerminal';
import { useResizable } from '@/hooks/useResizable';
import { matchesKeybinding } from '@/lib/keybinding';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/stores/settings';
import { useTerminalStore } from '@/stores/terminal';

interface QuickTerminalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void; // Fully close and destroy PTY
  cwd: string;
  onSessionInit: (sessionId: string) => void;
}

export function QuickTerminalModal({
  open,
  onOpenChange,
  onClose,
  cwd,
  onSessionInit,
}: QuickTerminalModalProps) {
  const modalPosition = useSettingsStore((s) => s.quickTerminal.modalPosition);
  const savedModalSize = useSettingsStore((s) => s.quickTerminal.modalSize);
  const setModalPosition = useSettingsStore((s) => s.setQuickTerminalModalPosition);
  const setModalSize = useSettingsStore((s) => s.setQuickTerminalModalSize);
  const xtermKeybindings = useSettingsStore((s) => s.xtermKeybindings);
  const { getAllQuickTerminalCwds } = useTerminalStore();

  // Generate a unique id on mount to force ShellTerminal remount.
  // useRef ensures the id stays stable for the component lifetime.
  const mountIdRef = useRef(`${Date.now()}-${Math.random().toString(36).slice(2)}`);

  // Maintain a set of rendered worktrees (once rendered, keep mounted).
  const [renderedCwds, setRenderedCwds] = useState<Set<string>>(new Set());

  // Handle full close: remove cwd to unmount ShellTerminal (PTY is destroyed by ShellTerminal cleanup).
  // Then notify the outside to clear the session record.
  const handleRealClose = useCallback(() => {
    // Remove from renderedCwds to unmount ShellTerminal (its cleanup destroys PTY).
    setRenderedCwds((prev) => {
      const updated = new Set(prev);
      updated.delete(cwd);
      return updated;
    });
    // Notify external to clear session record (do not destroy PTY again to avoid double-destroy).
    onClose();
  }, [cwd, onClose]);

  // When open and cwd is not in the set, add it.
  useEffect(() => {
    if (open && !renderedCwds.has(cwd)) {
      setRenderedCwds((prev) => new Set([...prev, cwd]));
    }
  }, [open, cwd, renderedCwds]);

  // Sync all cwds from store into the render set (ensure every cwd with a session is rendered).
  useEffect(() => {
    const storeCwds = getAllQuickTerminalCwds();
    if (storeCwds.length > 0) {
      setRenderedCwds((prev) => {
        const updated = new Set(prev);
        for (const c of storeCwds) {
          updated.add(c);
        }
        return updated;
      });
    }
  }, [getAllQuickTerminalCwds]);

  // Compute default size.
  const defaultSize = useMemo(() => {
    const width = Math.min(Math.max(window.innerWidth * 0.6, 600), 1200);
    const height = Math.min(Math.max(window.innerHeight * 0.35, 300), 600);
    return { width, height };
  }, []);

  // Compute default position.
  const defaultPositionRef = useRef<{ x: number; y: number } | null>(null);
  if (!defaultPositionRef.current) {
    const size = savedModalSize || defaultSize;
    const left = (window.innerWidth - size.width) / 2;
    const top = window.innerHeight - size.height - 40;
    defaultPositionRef.current = { x: left, y: top };
  }

  const { size, position, setPosition, isResizing, getResizeHandleProps } = useResizable({
    initialSize: savedModalSize || defaultSize,
    initialPosition: modalPosition || defaultPositionRef.current,
    minSize: { width: 400, height: 250 },
    maxSize: { width: window.innerWidth - 40, height: window.innerHeight - 80 },
    onSizeChange: setModalSize,
    onPositionChange: setModalPosition,
  });

  // Drag title bar.
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      // Ignore dragging while resizing.
      if (isResizing) return;
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    },
    [isResizing, position]
  );

  const handleDragMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || isResizing) return;
      setPosition({
        x: e.clientX - dragStartRef.current.x,
        y: e.clientY - dragStartRef.current.y,
      });
    },
    [isDragging, isResizing, setPosition]
  );

  const handleDragEnd = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      setModalPosition(position);
    }
  }, [isDragging, position, setModalPosition]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      return () => {
        document.removeEventListener('mousemove', handleDragMove);
        document.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, handleDragMove, handleDragEnd]);

  // ESC and close-tab shortcuts.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // ESC minimizes.
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onOpenChange(false);
        return;
      }

      // Cmd+W / Ctrl+W minimizes (consistent with close-tab behavior).
      if (matchesKeybinding(e, xtermKeybindings.closeTab)) {
        e.preventDefault();
        e.stopPropagation();
        onOpenChange(false);
      }
    };

    // Use capture phase to ensure it runs before other listeners.
    document.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => document.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [open, onOpenChange, xtermKeybindings.closeTab]);

  // Close on backdrop click.
  const modalRef = useRef<HTMLDivElement>(null);

  const handleBackdropClick = (e: React.MouseEvent) => {
    // Close when clicking the backdrop layer.
    if (e.target === e.currentTarget) {
      onOpenChange(false);
    }
  };

  return createPortal(
    // biome-ignore lint/a11y/useKeyWithClickEvents: ESC is handled in the useEffect above.
    <div
      onClick={handleBackdropClick}
      className={cn(
        'fixed inset-0 z-50 transition-all',
        // Show translucent backdrop when open.
        open ? 'bg-black/20 backdrop-blur-[2px]' : 'opacity-0 pointer-events-none'
      )}
    >
      {/* Modal window */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: stopPropagation is not an interactive behavior */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()} // Stop propagation to the backdrop
        className={cn(
          'fixed flex flex-col rounded-lg border bg-popover shadow-2xl transition-opacity',
          !open && 'opacity-0'
        )}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: `${size.width}px`,
          height: `${size.height}px`,
        }}
      >
        {/* Resize Handles */}
        {/* Edges - larger hit area while keeping a thin visual line */}
        <div
          {...getResizeHandleProps('n')}
          className="absolute top-0 left-0 right-0 h-1 cursor-n-resize z-10 hover:bg-primary/30 active:bg-primary/50"
        />
        <div
          {...getResizeHandleProps('s')}
          className="absolute bottom-0 left-0 right-0 h-1 cursor-s-resize z-10 hover:bg-primary/30 active:bg-primary/50"
        />
        <div
          {...getResizeHandleProps('w')}
          className="absolute top-0 bottom-0 left-0 w-1 cursor-w-resize z-10 hover:bg-primary/30 active:bg-primary/50"
        />
        <div
          {...getResizeHandleProps('e')}
          className="absolute top-0 bottom-0 right-0 w-1 cursor-e-resize z-10 hover:bg-primary/30 active:bg-primary/50"
        />
        {/* Corners - larger hit area */}
        <div
          {...getResizeHandleProps('nw')}
          className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize z-20"
        />
        <div
          {...getResizeHandleProps('ne')}
          className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize z-20"
        />
        <div
          {...getResizeHandleProps('sw')}
          className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize z-20"
        />
        <div
          {...getResizeHandleProps('se')}
          className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-20"
        />

        {/* Title bar - draggable */}
        <div
          onMouseDown={handleDragStart}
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
              title="最小化 (Esc)"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRealClose}
              className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
              title="关闭"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Terminal content - render all activated worktrees and use CSS to control visibility */}
        <div className="flex-1 min-h-0">
          {Array.from(renderedCwds).map((terminalCwd) => (
            <div
              key={`terminal-${mountIdRef.current}-${terminalCwd}`}
              className={cn('h-full', terminalCwd !== cwd && 'hidden')}
            >
              <ShellTerminal
                cwd={terminalCwd}
                isActive={open && terminalCwd === cwd}
                onInit={onSessionInit}
              />
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
