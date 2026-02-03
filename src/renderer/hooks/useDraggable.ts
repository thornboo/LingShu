import { useCallback, useEffect, useRef, useState } from 'react';

interface UseDraggableOptions {
  initialPosition: { x: number; y: number } | null;
  bounds?: { width: number; height: number }; // Element size
  containerBounds?: { width: number; height: number; left?: number; top?: number }; // Container size and offset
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
  const [hasDragged, setHasDragged] = useState(false); // Track whether a real drag occurred
  const dragStartPos = useRef({ x: 0, y: 0 });
  const initialDragPosition = useRef({ x: 0, y: 0 }); // Position at drag start

  // Compute clamping constraints.
  const clampPosition = useCallback(
    (pos: { x: number; y: number }) => {
      const container = containerBounds || {
        width: window.innerWidth,
        height: window.innerHeight,
        left: 0,
        top: 0,
      };

      // If container offsets are provided (fixed-positioning case), use absolute coordinates.
      if (container.left !== undefined && container.top !== undefined) {
        const minX = container.left;
        const maxX = container.left + container.width - bounds.width;
        const minY = container.top;
        const maxY = container.top + container.height - bounds.height;

        return {
          x: Math.max(minX, Math.min(pos.x, maxX)),
          y: Math.max(minY, Math.min(pos.y, maxY)),
        };
      }

      // Default logic (relative positioning).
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

  // Initialize via the useState initializer (runs once).
  const [position, setPosition] = useState(() => {
    if (initialPosition) {
      return clampPosition(initialPosition);
    }
    // Center by default.
    const container = containerBounds || {
      width: window.innerWidth,
      height: window.innerHeight,
    };
    return clampPosition({
      x: (container.width - bounds.width) / 2,
      y: (container.height - bounds.height) / 2,
    });
  });

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      setHasDragged(false); // Reset drag flag
      initialDragPosition.current = { x: position.x, y: position.y }; // Record starting position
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

      // If moved more than 5px, treat as drag rather than click.
      if (!hasDragged) {
        const dx = newPos.x - initialDragPosition.current.x;
        const dy = newPos.y - initialDragPosition.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 5) {
          setHasDragged(true);
        }
      }

      setPosition(clampPosition(newPos));
    },
    [isDragging, clampPosition, hasDragged]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onPositionChange?.(position);
      // Delay resetting hasDragged so click handlers can detect it.
      setTimeout(() => setHasDragged(false), 100);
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

  // Re-clamp position on window resize.
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => clampPosition(prev));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [clampPosition]);

  return {
    position,
    isDragging,
    hasDragged, // Whether a drag actually happened
    dragHandlers: {
      onMouseDown: handleMouseDown,
    },
  };
}
