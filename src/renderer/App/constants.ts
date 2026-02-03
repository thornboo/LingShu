// Animation config
export const panelTransition = { type: 'spring' as const, stiffness: 400, damping: 30 };

// Tab types
export type TabId = 'chat' | 'file' | 'terminal' | 'source-control' | 'settings';

// Tab metadata configuration
export interface TabConfig {
  id: TabId;
  icon: React.ElementType;
  labelKey: string;
}

// Default tab order
export const DEFAULT_TAB_ORDER: TabId[] = ['chat', 'file', 'terminal', 'source-control'];

// ========== Repository Group ==========

/** All groups ID (special value). */
export const ALL_GROUP_ID = '__all__';

/** Group emoji presets. */
export const GROUP_EMOJI_PRESETS = ['🏠', '💼', '🧪', '📦', '🎮', '📚', '🔧', '🌟', '🎯', '🚀'];

/** Group label color presets (hex). */
export const GROUP_COLOR_PRESETS = [
  '#3b82f6', // blue
  '#22c55e', // green
  '#f59e0b', // amber
  '#ef4444', // red
  '#a855f7', // purple
  '#06b6d4', // cyan
  '#f97316', // orange
  '#64748b', // slate
] as const;

/** Default group label color. */
export const DEFAULT_GROUP_COLOR: string = GROUP_COLOR_PRESETS[0];

/** Generate a group ID. */
export const generateGroupId = (): string =>
  `group_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

/** Repository group. */
export interface RepositoryGroup {
  /** Unique identifier. */
  id: string;
  /** Group name. */
  name: string;
  /** Emoji icon. */
  emoji: string;
  /** Label color (hex). */
  color: string;
  /** Display order. */
  order: number;
}

// Repository type
export interface Repository {
  name: string;
  path: string;
  /** Group ID; undefined means only show under "All". */
  groupId?: string;
}

// Panel size constraints
export const REPOSITORY_MIN = 200;
export const REPOSITORY_MAX = 400;
export const REPOSITORY_DEFAULT = 240;
export const WORKTREE_MIN = 200;
export const WORKTREE_MAX = 400;
export const WORKTREE_DEFAULT = 280;

// Tree layout constraints
export const TREE_SIDEBAR_MIN = 200;
export const TREE_SIDEBAR_DEFAULT = 280;
