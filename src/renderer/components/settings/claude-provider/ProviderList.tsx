import { getPresetsByTool } from '@shared/data/provider-presets';
import type { ClaudeProvider } from '@shared/types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Reorder, useDragControls } from 'framer-motion';
import {
  Ban,
  Check,
  CheckCircle,
  Circle,
  Eye,
  GripVertical,
  Pencil,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/components/ui/dialog';
import { toastManager } from '@/components/ui/toast';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/components/ui/tooltip';
import { useShouldPoll } from '@/hooks/useWindowFocus';
import { useI18n } from '@/i18n';
import {
  clearClaudeProviderSwitch,
  isClaudeProviderMatch,
  markClaudeProviderSwitch,
} from '@/lib/claudeProvider';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/stores/settings';
import { BackupRestoreDialog } from './BackupRestoreDialog';
import { ConflictWarning } from './ConflictWarning';
import { ProviderDialog } from './ProviderDialog';

interface ProviderListProps {
  className?: string;
}

interface ProviderItemProps {
  provider: ClaudeProvider;
  isActive: boolean;
  isDisabled: boolean;
  onSwitch: (provider: ClaudeProvider) => void;
  onToggleEnabled: (provider: ClaudeProvider, e: React.MouseEvent) => void;
  onEdit: (provider: ClaudeProvider) => void;
  onDelete: (provider: ClaudeProvider) => void;
  t: (key: string) => string;
}

function ProviderItem({
  provider,
  isActive,
  isDisabled,
  onSwitch,
  onToggleEnabled,
  onEdit,
  onDelete,
  t,
}: ProviderItemProps) {
  const controls = useDragControls();
  const isDraggingRef = React.useRef(false);

  return (
    <Reorder.Item
      key={provider.id}
      value={provider}
      dragListener={false}
      dragControls={controls}
      className={cn(
        'group flex items-center justify-between rounded-md px-3 py-2 transition-colors',
        isActive
          ? 'bg-accent text-accent-foreground'
          : isDisabled
            ? 'opacity-60'
            : 'cursor-pointer hover:bg-accent/50'
      )}
      onClick={() => {
        // If the mouse was released on the drag handle, do not trigger selection.
        if (isDraggingRef.current) {
          isDraggingRef.current = false;
          return;
        }
        !isActive && !isDisabled && onSwitch(provider);
      }}
      onKeyDown={(e) => {
        if (!isActive && !isDisabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSwitch(provider);
        }
      }}
      drag="y"
    >
      <div className="flex items-center gap-2">
        <div
          role="button"
          tabIndex={0}
          aria-label={t('Drag to reorder')}
          onPointerDown={(e) => {
            isDraggingRef.current = true;
            controls.start(e);
          }}
          className="cursor-grab text-muted-foreground active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </div>

        {isActive ? (
          <CheckCircle className="h-4 w-4" />
        ) : (
          <Circle className="h-4 w-4 text-muted-foreground" />
        )}

        <span
          className={cn('text-sm font-medium', isDisabled && 'text-muted-foreground line-through')}
        >
          {provider.name}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger>
            <Button variant="ghost" size="icon-xs" onClick={(e) => onToggleEnabled(provider, e)}>
              {isDisabled ? (
                <Check className="h-3.5 w-3.5 text-muted-foreground" />
              ) : (
                <Ban className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipPopup>
            {isDisabled ? t('Click to enable this Provider') : t('Click to disable this Provider')}
          </TooltipPopup>
        </Tooltip>

        <Button
          variant="ghost"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(provider);
          }}
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>

        <Button
          variant="ghost"
          size="icon-xs"
          className="text-destructive hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(provider);
          }}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </Reorder.Item>
  );
}

export function ProviderList({ className }: ProviderListProps) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const providers = useSettingsStore((s) => s.claudeCodeIntegration.providers);
  const removeClaudeProvider = useSettingsStore((s) => s.removeClaudeProvider);
  const shouldPoll = useShouldPoll();

  const setClaudeProviderEnabled = useSettingsStore((s) => s.setClaudeProviderEnabled);
  const setClaudeProviderOrder = useSettingsStore((s) => s.setClaudeProviderOrder);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingProvider, setEditingProvider] = React.useState<ClaudeProvider | null>(null);
  const [saveFromCurrent, setSaveFromCurrent] = React.useState(false);
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [backupDialogOpen, setBackupDialogOpen] = React.useState(false);

  // Read current Claude settings (stop polling when the window is idle).
  const { data: claudeData, isLoading: isClaudeSettingsLoading } = useQuery({
    queryKey: ['claude-settings'],
    queryFn: () => window.electronAPI.claudeProvider.readSettings(),
    refetchInterval: shouldPoll ? 30000 : false,
  });

  // Listen for settings.json change events (triggered by main-process fs.watch).
  // Refresh immediately when external tools (e.g. cc-switch) modify the config.
  // Stop listening when the window is idle to save resources.
  React.useEffect(() => {
    if (!shouldPoll) return;

    const cleanup = window.electronAPI.claudeProvider.onSettingsChanged(() => {
      queryClient.invalidateQueries({ queryKey: ['claude-settings'] });
    });
    return cleanup;
  }, [queryClient, shouldPoll]);

  // Compute currently active provider.
  const activeProvider = React.useMemo(() => {
    const currentConfig = claudeData?.extracted;
    if (!currentConfig) return null;
    return providers.find((p) => isClaudeProviderMatch(p, currentConfig)) ?? null;
  }, [providers, claudeData?.extracted]);

  // Check whether the current config is unsaved.
  const hasUnsavedConfig = React.useMemo(() => {
    if (!claudeData?.extracted?.baseUrl) return false;
    return !activeProvider;
  }, [claudeData?.extracted, activeProvider]);

  const matchedPreset = React.useMemo(() => {
    const baseUrl = claudeData?.extracted?.baseUrl?.trim();
    if (!baseUrl) return null;
    return getPresetsByTool('claude').find((p) => p.baseUrl === baseUrl) ?? null;
  }, [claudeData?.extracted?.baseUrl]);

  // Switch provider.
  const handleSwitch = async (provider: ClaudeProvider) => {
    markClaudeProviderSwitch(provider);
    const success = await window.electronAPI.claudeProvider.apply(provider);
    if (success) {
      queryClient.invalidateQueries({ queryKey: ['claude-settings'] });
      toastManager.add({
        type: 'success',
        title: t('Provider switched'),
        description: provider.name,
      });
    } else {
      clearClaudeProviderSwitch();
    }
  };

  // Edit provider.
  const handleEdit = (provider: ClaudeProvider) => {
    setEditingProvider(provider);
    setSaveFromCurrent(false);
    setDialogOpen(true);
  };

  // Delete provider.
  const handleDelete = (provider: ClaudeProvider) => {
    removeClaudeProvider(provider.id);
  };

  // Handle drag reorder.
  const handleReorder = (newProviders: ClaudeProvider[]) => {
    setClaudeProviderOrder(newProviders);
  };

  const handleToggleEnabled = (provider: ClaudeProvider, e: React.MouseEvent) => {
    e.stopPropagation();
    setClaudeProviderEnabled(provider.id, provider.enabled === false);
  };

  // Add provider.
  const handleAdd = () => {
    setEditingProvider(null);
    setSaveFromCurrent(false);
    setDialogOpen(true);
  };

  // Save from current config.
  const handleSaveFromCurrent = () => {
    setEditingProvider(null);
    setSaveFromCurrent(true);
    setDialogOpen(true);
  };

  React.useEffect(() => {
    const handlePreviewOpen = () => setPreviewOpen(true);
    const handleSaveOpen = () => {
      setEditingProvider(null);
      setSaveFromCurrent(true);
      setDialogOpen(true);
    };

    window.addEventListener('open-settings-provider-preview', handlePreviewOpen);
    window.addEventListener('open-settings-provider-save', handleSaveOpen);

    return () => {
      window.removeEventListener('open-settings-provider-preview', handlePreviewOpen);
      window.removeEventListener('open-settings-provider-save', handleSaveOpen);
    };
  }, []);

  return (
    <div className={cn('space-y-3', className)}>
      {/* Config conflict warning */}
      <ConflictWarning />

      <Card className="gap-3 py-4">
        <CardHeader className="px-4">
          <CardTitle className="text-sm">{t('Current Configuration')}</CardTitle>
          <CardDescription className="text-xs">
            {t('Config file')}: <code className="text-xs">~/.claude/settings.json</code>
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="xs"
              className="h-6"
              onClick={() => setBackupDialogOpen(true)}
            >
              {t('Manage Backups')}
            </Button>
          </CardAction>
        </CardHeader>
        <CardPanel className="space-y-1 px-4">
          {isClaudeSettingsLoading ? (
            <div className="text-xs text-muted-foreground">{t('Loading...')}</div>
          ) : claudeData?.extracted ? (
            <>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="shrink-0">{t('Base URL')}:</span>
                <code className="min-w-0 flex-1 truncate">{claudeData.extracted.baseUrl}</code>
              </div>
              {matchedPreset && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="shrink-0">{t('Preset')}:</span>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {t(matchedPreset.name)}
                  </Badge>
                </div>
              )}
              {activeProvider && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="shrink-0">{t('Provider')}:</span>
                  <span className="min-w-0 flex-1 truncate">{activeProvider.name}</span>
                </div>
              )}
            </>
          ) : (
            <div className="text-xs text-muted-foreground">{t('No Claude config detected')}</div>
          )}
        </CardPanel>
      </Card>

      {/* Current config status */}
      {hasUnsavedConfig && claudeData?.extracted && (
        <div className="flex items-center justify-between rounded-md border border-dashed border-yellow-500/50 bg-yellow-500/5 px-3 py-2">
          <span className="text-sm text-muted-foreground">{t('Current config not saved')}</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="xs" className="h-6" onClick={() => setPreviewOpen(true)}>
              <Eye className="mr-1 h-3.5 w-3.5" />
              {t('Preview')}
            </Button>
            <Button variant="outline" size="xs" className="h-6" onClick={handleSaveFromCurrent}>
              <Save className="mr-1.5 h-3.5 w-3.5" />
              {t('Save')}
            </Button>
          </div>
        </div>
      )}

      {/* Provider list */}
      {providers.length > 0 ? (
        <Reorder.Group axis="y" values={providers} onReorder={handleReorder} className="space-y-1">
          {providers.map((provider) => {
            const isActive = activeProvider?.id === provider.id;
            const isDisabled = provider.enabled === false;

            return (
              <ProviderItem
                key={provider.id}
                provider={provider}
                isActive={isActive}
                isDisabled={isDisabled}
                onSwitch={handleSwitch}
                onToggleEnabled={handleToggleEnabled}
                onEdit={handleEdit}
                onDelete={handleDelete}
                t={t}
              />
            );
          })}
        </Reorder.Group>
      ) : (
        <div className="py-4 text-center text-sm text-muted-foreground">
          {t('No providers configured')}
        </div>
      )}

      {/* Add button */}
      <Button variant="outline" size="sm" className="w-full" onClick={handleAdd}>
        <Plus className="mr-1.5 h-3.5 w-3.5" />
        {t('Add Provider')}
      </Button>

      {/* Dialogs */}
      <ProviderDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        provider={editingProvider}
        initialValues={saveFromCurrent ? claudeData?.extracted : undefined}
      />

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogPopup className="max-w-xl" showCloseButton>
          <DialogHeader>
            <DialogTitle>{t('Preview')}</DialogTitle>
          </DialogHeader>
          <DialogPanel>
            <pre className="max-h-[420px] whitespace-pre-wrap rounded-md bg-muted/60 p-3 text-xs text-muted-foreground">
              {JSON.stringify(
                {
                  env: {
                    ANTHROPIC_BASE_URL: claudeData?.settings?.env?.ANTHROPIC_BASE_URL,
                    ANTHROPIC_API_KEY: claudeData?.settings?.env?.ANTHROPIC_API_KEY,
                    ANTHROPIC_AUTH_TOKEN: claudeData?.settings?.env?.ANTHROPIC_AUTH_TOKEN,
                    ANTHROPIC_DEFAULT_SONNET_MODEL:
                      claudeData?.settings?.env?.ANTHROPIC_DEFAULT_SONNET_MODEL,
                    ANTHROPIC_DEFAULT_OPUS_MODEL:
                      claudeData?.settings?.env?.ANTHROPIC_DEFAULT_OPUS_MODEL,
                    ANTHROPIC_DEFAULT_HAIKU_MODEL:
                      claudeData?.settings?.env?.ANTHROPIC_DEFAULT_HAIKU_MODEL,
                  },
                },
                null,
                2
              )}
            </pre>
          </DialogPanel>
          <DialogFooter variant="default">
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" className="h-8" onClick={handleSaveFromCurrent}>
                {t('Save')}
              </Button>
              <Button size="sm" className="h-8" onClick={() => setPreviewOpen(false)}>
                {t('Close')}
              </Button>
            </div>
          </DialogFooter>
        </DialogPopup>
      </Dialog>

      {/* Backup restore dialog */}
      <BackupRestoreDialog
        open={backupDialogOpen}
        onOpenChange={setBackupDialogOpen}
        onRestoreComplete={() => {
          queryClient.invalidateQueries({ queryKey: ['claude-settings'] });
        }}
      />
    </div>
  );
}
