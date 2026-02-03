import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  defaultSidebar: [
    {
      type: 'category',
      label: '使用指南',
      items: [
        'guide/getting-started',
        'guide/initial-configuration',
        'guide/interface-overview',
      ],
    },
    {
      type: 'category',
      label: '功能介绍',
      items: [
        'features/code-editor',
        'features/integrated-terminal',
        'features/git-version-control',
        'features/worktree-management',
        'features/agent-collaboration',
        'features/claude-integration',
        'features/codex-integration',
        'features/gemini-integration',
        'features/code-review',
        'features/hapi-remote-sharing',
        'features/settings-system',
      ],
    },
    {
      type: 'category',
      label: '系统架构',
      items: [
        'architecture/system-architecture',
        'architecture/main-process-architecture',
        'architecture/renderer-process-architecture',
        'architecture/ipc-communication-design',
      ],
    },
    {
      type: 'category',
      label: 'API 参考',
      items: ['api/ipc-channels', 'api/state-management', 'api/type-definitions'],
    },
    {
      type: 'category',
      label: '教程',
      items: [
        'tutorials/basic-operations',
        'tutorials/advanced-tips',
        'tutorials/shortcuts',
      ],
    },
    {
      type: 'category',
      label: 'UI 设计系统',
      items: [
        'ui/design-system',
        'ui/component-guidelines',
        'ui/z-index-management',
      ],
    },
    {
      type: 'category',
      label: '项目信息',
      items: [
        'project/product-vision',
        'project/implementation-status',
        'project/changelog',
        'project/contributing',
        'project/development-guidelines',
        'project/faq',
      ],
    },
    {
      type: 'category',
      label: '开发计划',
      items: [
        {
          type: 'category',
          label: '路线图',
          items: [
            'dev-plan/plans/phase1-zero-config',
            'dev-plan/plans/phase2-workflow-engine',
            'dev-plan/plans/phase3-quality-control',
            'dev-plan/plans/phase4-visual-orchestration',
          ],
        },
        {
          type: 'category',
          label: '功能设计',
          items: [
            'dev-plan/plans/quick-terminal-design',
            'dev-plan/plans/quick-terminal-detailed-design',
            'dev-plan/plans/settings-page-tabs',
            'dev-plan/plans/status-line-integration',
          ],
        },
        'dev-plan/architecture/integration-blueprint',
        'dev-plan/research/industry-analysis',
      ],
    },
  ],
};

export default sidebars;

