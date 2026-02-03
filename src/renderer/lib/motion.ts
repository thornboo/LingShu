import type { Transition, Variants } from 'framer-motion';

// ============================================================================
// Spring config
// ============================================================================

/**
 * Fast spring - for primary interactions (panel switches, dialogs, etc.).
 * Perceived duration is about 150-200ms.
 */
export const springFast: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
  mass: 0.8,
};

/**
 * Standard spring - for layout animations (panel resize, etc.).
 * Matches the existing panelTransition.
 */
export const springStandard: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
};

/**
 * Gentle spring - for secondary animations (tooltips, micro-interactions).
 */
export const springGentle: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 25,
};

/**
 * Fast transition - for simple fade in/out.
 */
export const transitionFast: Transition = {
  duration: 0.15,
  ease: 'easeOut',
};

/**
 * Panel transition - kept for backward compatibility; same as springStandard.
 * @deprecated Use springStandard instead.
 */
export const panelTransition = springStandard;

// ============================================================================
// Common variants
// ============================================================================

/**
 * Fade in/out.
 */
export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

/**
 * Scale in - for overlays like dialogs, menus, etc.
 */
export const scaleInVariants: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

/**
 * Slide up - for toasts, tooltips, etc.
 */
export const slideUpVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 8 },
};

/**
 * Slide down.
 */
export const slideDownVariants: Variants = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

/**
 * Slide in from the right - for right-side drawers.
 */
export const slideRightVariants: Variants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 16 },
};

/**
 * Slide in from the left - for left-side drawers.
 */
export const slideLeftVariants: Variants = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
};

// ============================================================================
// Dimension variants
// ============================================================================

/**
 * Expand/collapse height - for accordions, list expansion, etc.
 */
export const heightVariants: Variants = {
  initial: { height: 0, opacity: 0 },
  animate: { height: 'auto', opacity: 1 },
  exit: { height: 0, opacity: 0 },
};

/**
 * Expand/collapse width - for sidebars.
 */
export const widthVariants: Variants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: 'auto', opacity: 1 },
  exit: { width: 0, opacity: 0 },
};

// ============================================================================
// List variants
// ============================================================================

/**
 * List container - use with staggerChildren.
 */
export const listContainerVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
  exit: { opacity: 0 },
};

/**
 * List item.
 */
export const listItemVariants: Variants = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
};

// ============================================================================
// Micro-interactions
// ============================================================================

/**
 * Button tap scale.
 */
export const tapScale = { scale: 0.97 };

/**
 * Subtle hover scale.
 */
export const hoverScale = { scale: 1.02 };

/**
 * Icon button hover.
 */
export const iconButtonHover = { scale: 1.1 };

// ============================================================================
// Utilities
// ============================================================================

/**
 * Get slide variants by direction.
 */
export function getSlideVariants(direction: 'up' | 'down' | 'left' | 'right'): Variants {
  switch (direction) {
    case 'up':
      return slideUpVariants;
    case 'down':
      return slideDownVariants;
    case 'left':
      return slideLeftVariants;
    case 'right':
      return slideRightVariants;
  }
}
