import type { ClaudeSettingsBackupInfo } from '@shared/types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { History, RotateCcw, Trash2 } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/components/ui/dialog';
import { toastManager } from '@/components/ui/toast';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

interface BackupRestoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRestoreComplete?: () => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDateTime(timestamp: number, locale: string): string {
  const date = new Date(timestamp);
  return date.toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function BackupRestoreDialog({
  open,
  onOpenChange,
  onRestoreComplete,
}: BackupRestoreDialogProps) {
  const { t, locale } = useI18n();
  const queryClient = useQueryClient();
  const [restoring, setRestoring] = React.useState<string | null>(null);
  const [deleting, setDeleting] = React.useState<string | null>(null);

  const { data: backups = [], isLoading } = useQuery({
    queryKey: ['claude-backups'],
    queryFn: () => window.electronAPI.claudeProvider.listBackups(),
    enabled: open,
  });

  const handleRestore = async (backup: ClaudeSettingsBackupInfo) => {
    if (restoring) return;

    setRestoring(backup.filename);
    try {
      const success = await window.electronAPI.claudeProvider.restoreBackup(backup.filename);
      if (success) {
        toastManager.add({
          type: 'success',
          title: t('Backup restored successfully'),
        });
        queryClient.invalidateQueries({ queryKey: ['claude-backups'] });
        onRestoreComplete?.();
        onOpenChange(false);
      } else {
        toastManager.add({
          type: 'error',
          title: t('Failed to restore backup'),
        });
      }
    } catch (error) {
      console.error('Failed to restore backup:', error);
      toastManager.add({
        type: 'error',
        title: t('Failed to restore backup'),
      });
    } finally {
      setRestoring(null);
    }
  };

  const handleDelete = async (backup: ClaudeSettingsBackupInfo) => {
    if (deleting) return;

    setDeleting(backup.filename);
    try {
      const success = await window.electronAPI.claudeProvider.deleteBackup(backup.filename);
      if (success) {
        toastManager.add({
          type: 'success',
          title: t('Backup deleted'),
        });
        queryClient.invalidateQueries({ queryKey: ['claude-backups'] });
      } else {
        toastManager.add({
          type: 'error',
          title: t('Failed to delete backup'),
        });
      }
    } catch (error) {
      console.error('Failed to delete backup:', error);
      toastManager.add({
        type: 'error',
        title: t('Failed to delete backup'),
      });
    } finally {
      setDeleting(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPopup className="max-w-md" showCloseButton>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="h-4 w-4" />
            {t('Backup History')}
          </DialogTitle>
        </DialogHeader>
        <DialogPanel className="max-h-[400px] overflow-y-auto">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-muted-foreground">{t('Loading...')}</div>
          ) : backups.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              {t('No backups available')}
            </div>
          ) : (
            <div className="space-y-2">
              {backups.map((backup) => (
                <div
                  key={backup.filename}
                  className={cn(
                    'flex items-center justify-between rounded-md border px-3 py-2',
                    'hover:bg-accent/50 transition-colors'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">
                      {formatDateTime(backup.createdAt, locale)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatFileSize(backup.size)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => handleRestore(backup)}
                      disabled={restoring !== null || deleting !== null}
                      title={t('Restore')}
                    >
                      <RotateCcw
                        className={cn(
                          'h-3.5 w-3.5',
                          restoring === backup.filename && 'animate-spin'
                        )}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDelete(backup)}
                      disabled={restoring !== null || deleting !== null}
                      title={t('Delete')}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogPanel>
        <DialogFooter variant="default">
          <Button size="sm" className="h-8" onClick={() => onOpenChange(false)}>
            {t('Close')}
          </Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
