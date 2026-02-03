import { getPresetsByTool } from '@shared/data/provider-presets';
import type { ProviderPreset, ProviderTargetTool } from '@shared/types';
import { ExternalLink } from 'lucide-react';
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';

interface PresetQuickSelectProps {
  tool: ProviderTargetTool;
  selectedId?: string | null;
  onSelect: (preset: ProviderPreset) => void;
  className?: string;
}

export function PresetQuickSelect({
  tool,
  selectedId,
  onSelect,
  className,
}: PresetQuickSelectProps) {
  const { t } = useI18n();
  const presets = React.useMemo(() => getPresetsByTool(tool), [tool]);
  const customPreset = React.useMemo<ProviderPreset>(
    () => ({
      id: 'custom',
      name: 'Custom',
      description: 'Fill in manually',
      baseUrl: '',
      authType: 'api_key',
      targetTool: tool,
      tags: ['custom'],
    }),
    [tool]
  );

  const presetItems = [customPreset, ...presets];

  return (
    <div className={cn('space-y-2', className)}>
      <div className="text-sm font-medium text-muted-foreground">{t('Quick select a preset')}</div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {presetItems.map((preset) => {
          const isSelected = preset.id === selectedId || (preset.id === 'custom' && !selectedId);
          const websiteLabel = preset.authType === 'none' ? t('Learn More') : t('Get API Key');
          const website = preset.website;

          return (
            <div
              key={preset.id}
              onClick={() => onSelect(preset)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(preset);
                }
              }}
              role="button"
              tabIndex={0}
              className={cn(
                'flex flex-col items-start rounded-md border px-3 py-2 text-left transition-colors',
                'hover:bg-accent/50',
                isSelected && 'border-primary bg-accent/40'
              )}
            >
              <div className="flex w-full items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                  {t(preset.name)}
                </span>
                {preset.tags?.includes('recommended') && (
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {t('Recommended')}
                  </Badge>
                )}
              </div>

              <span className="mt-1 text-xs text-muted-foreground">{t(preset.description)}</span>

              {website && (
                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.electronAPI.shell.openExternal(website);
                  }}
                >
                  <ExternalLink className="h-3 w-3" />
                  {websiteLabel}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
