import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '@/i18n';
import { scaleInVariants, springFast } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { Z_INDEX } from '@/lib/z-index';
import { useSettingsStore } from '@/stores/settings';
import type { SettingsCategory } from './constants';
import { SettingsContent } from './SettingsContent';

interface DraggableSettingsWindowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeCategory?: SettingsCategory;
  onCategoryChange?: (category: SettingsCategory) => void;
  scrollToProvider?: boolean;
}

export function DraggableSettingsWindow({
  open,
  onOpenChange,
  activeCategory,
  onCategoryChange,
  scrollToProvider,
}: DraggableSettingsWindowProps) {
  const { t } = useI18n();
  const savedPosition = useSettingsStore((s) => s.settingsModalPosition);
  const setSettingsModalPosition = useSettingsStore((s) => s.setSettingsModalPosition);
  const setSettingsDisplayMode = useSettingsStore((s) => s.setSettingsDisplayMode);

  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState(savedPosition || { x: 0, y: 0 });
  const dragStartPos = useRef<{ x: number; y: number; lastX?: number; lastY?: number }>({
    x: 0,
    y: 0,
  });
  const windowRef = useRef<HTMLDivElement>(null);

  // Window size constants
  const WINDOW_WIDTH = 896; // max-w-4xl
  const WINDOW_HEIGHT = 600;

  // macOS traffic lights safe margin (avoid title bar being covered)
  const isMac = window.electronAPI.env.platform === 'darwin';
  const MAC_SAFE_MARGIN_X = 0; // No left constraint
  const MAC_SAFE_MARGIN_Y = 50; // Traffic lights height + padding

  // Centering calculation and position validation
  useEffect(() => {
    if (!open) return;

    const minX = isMac ? MAC_SAFE_MARGIN_X : 0;
    const minY = isMac ? MAC_SAFE_MARGIN_Y : 0;
    const centerX = Math.max(minX, (window.innerWidth - WINDOW_WIDTH) / 2);
    const centerY = Math.max(minY, (window.innerHeight - WINDOW_HEIGHT) / 2);

    if (!savedPosition) {
      // First open: center.
      setPosition({ x: centerX, y: centerY });
    } else {
      // Validate saved position is within safe bounds.
      const isOutOfBounds =
        savedPosition.x < minX ||
        savedPosition.y < minY ||
        savedPosition.x + WINDOW_WIDTH > window.innerWidth ||
        savedPosition.y + WINDOW_HEIGHT > window.innerHeight;

      if (isOutOfBounds) {
        // Out of bounds: reset to center.
        setPosition({ x: centerX, y: centerY });
        setSettingsModalPosition({ x: centerX, y: centerY });
      } else {
        setPosition(savedPosition);
      }
    }
  }, [open, savedPosition, setSettingsModalPosition, isMac]);

  // Close on ESC.
  useEffect(() => {
    if (!open) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, onOpenChange]);

  // Drag logic - use direct DOM updates to avoid lag from React re-renders.
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('.no-drag')) return;
      setIsDragging(true);
      dragStartPos.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    },
    [position]
  );

  useEffect(() => {
    if (!isDragging) return;

    const minX = isMac ? MAC_SAFE_MARGIN_X : 0;
    const minY = isMac ? MAC_SAFE_MARGIN_Y : 0;

    const handleMouseMove = (e: MouseEvent) => {
      let newX = e.clientX - dragStartPos.current.x;
      let newY = e.clientY - dragStartPos.current.y;

      // Clamp to bounds (prevent dragging off-screen).
      newX = Math.max(minX, Math.min(newX, window.innerWidth - WINDOW_WIDTH));
      newY = Math.max(minY, Math.min(newY, window.innerHeight - WINDOW_HEIGHT));

      // Mutate DOM directly to avoid re-render lag from React state updates.
      if (windowRef.current) {
        windowRef.current.style.left = `${newX}px`;
        windowRef.current.style.top = `${newY}px`;
      }
      // Store latest position for syncing to state on mouseup.
      dragStartPos.current.lastX = newX;
      dragStartPos.current.lastY = newY;
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      // Sync final position to React state.
      const finalX = dragStartPos.current.lastX ?? position.x;
      const finalY = dragStartPos.current.lastY ?? position.y;
      setPosition({ x: finalX, y: finalY });
      setSettingsModalPosition({ x: finalX, y: finalY });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isMac, position.x, position.y, setSettingsModalPosition]);

  if (!open) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Draggable window */}
          <motion.div
            ref={windowRef}
            variants={scaleInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={isDragging ? { duration: 0 } : springFast}
            className="fixed flex flex-col rounded-2xl border bg-popover shadow-lg"
            style={
              {
                // Use left/top instead of transform to avoid conflicts with framer-motion animations.
                left: `${position.x}px`,
                top: `${position.y}px`,
                width: `${WINDOW_WIDTH}px`,
                height: `${WINDOW_HEIGHT}px`,
                zIndex: Z_INDEX.SETTINGS_WINDOW,
                // Prevent main window drag-region from leaking through.
                WebkitAppRegion: 'no-drag',
              } as React.CSSProperties
            }
          >
            {/* Draggable title bar */}
            <div
              className={cn(
                'flex items-center justify-between border-b px-4 py-3 select-none rounded-t-2xl',
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              )}
              onMouseDown={handleMouseDown}
            >
              <h2 className="text-lg font-medium">{t('Settings')}</h2>
              <div className="no-drag flex items-center gap-2">
                {/* Switch button: switch to TAB mode */}
                <button
                  type="button"
                  onClick={() => setSettingsDisplayMode('tab')}
                  className="flex h-6 items-center gap-1 rounded px-2 text-xs text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
                  title={t('Switch to TAB mode')}
                >
                  <LayoutGrid className="h-3 w-3" />
                  {t('Switch to TAB mode')}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Settings content */}
            <div className="flex flex-1 min-h-0">
              <SettingsContent
                activeCategory={activeCategory}
                onCategoryChange={onCategoryChange}
                scrollToProvider={scrollToProvider}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
