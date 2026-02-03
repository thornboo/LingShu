import { getPresetsByTool } from '@shared/data/provider-presets';
import type { ClaudeProvider, ProviderPreset } from '@shared/types';
import { useQueryClient } from '@tanstack/react-query';
import { ChevronRight, ExternalLink, Eye, EyeOff, Settings2 } from 'lucide-react';
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toastManager } from '@/components/ui/toast';
import { useI18n } from '@/i18n';
import { clearClaudeProviderSwitch, markClaudeProviderSwitch } from '@/lib/claudeProvider';
import { Z_INDEX } from '@/lib/z-index';
import { useSettingsStore } from '@/stores/settings';

interface ProviderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  provider?: ClaudeProvider | null;
  initialValues?: Partial<ClaudeProvider> | null;
}

/** Group presets by region. */
function groupPresets(presets: ProviderPreset[]) {
  const china = presets.filter((p) => p.region === 'china');
  const global = presets.filter(
    (p) => p.region === 'global' && !p.tags?.includes('local') && !p.tags?.includes('free')
  );
  const local = presets.filter((p) => p.tags?.includes('local') || p.tags?.includes('free'));
  return { china, global, local };
}

export function ProviderDialog({
  open,
  onOpenChange,
  provider,
  initialValues,
}: ProviderDialogProps) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const addClaudeProvider = useSettingsStore((s) => s.addClaudeProvider);
  const updateClaudeProvider = useSettingsStore((s) => s.updateClaudeProvider);

  const isEditing = !!provider;

  // Form state
  const [showToken, setShowToken] = React.useState(false);
  const [name, setName] = React.useState('');
  const [baseUrl, setBaseUrl] = React.useState('');
  const [authToken, setAuthToken] = React.useState('');
  const [model, setModel] = React.useState('');
  const [smallFastModel, setSmallFastModel] = React.useState('');
  const [defaultSonnetModel, setDefaultSonnetModel] = React.useState('');
  const [defaultOpusModel, setDefaultOpusModel] = React.useState('');
  const [defaultHaikuModel, setDefaultHaikuModel] = React.useState('');

  const presets = React.useMemo(() => getPresetsByTool('claude'), []);
  const { china, global, local } = React.useMemo(() => groupPresets(presets), [presets]);
  const [selectedPresetId, setSelectedPresetId] = React.useState<string>('custom');

  const selectedPreset = React.useMemo(
    () =>
      selectedPresetId && selectedPresetId !== 'custom'
        ? (presets.find((p) => p.id === selectedPresetId) ?? null)
        : null,
    [presets, selectedPresetId]
  );

  // Initialize form
  React.useEffect(() => {
    if (open) {
      setShowToken(false);
      if (provider) {
        setName(provider.name);
        setBaseUrl(provider.baseUrl);
        setAuthToken(provider.authToken);
        setModel(provider.model ?? '');
        setSmallFastModel(provider.smallFastModel ?? '');
        setDefaultSonnetModel(provider.defaultSonnetModel ?? '');
        setDefaultOpusModel(provider.defaultOpusModel ?? '');
        setDefaultHaikuModel(provider.defaultHaikuModel ?? '');
      } else if (initialValues) {
        setName('');
        setBaseUrl(initialValues.baseUrl ?? '');
        setAuthToken(initialValues.authToken ?? '');
        setModel('');
        setSmallFastModel('');
        setDefaultSonnetModel(initialValues.defaultSonnetModel ?? '');
        setDefaultOpusModel(initialValues.defaultOpusModel ?? '');
        setDefaultHaikuModel(initialValues.defaultHaikuModel ?? '');
      } else {
        setName('');
        setBaseUrl('');
        setAuthToken('');
        setModel('');
        setSmallFastModel('');
        setDefaultSonnetModel('');
        setDefaultOpusModel('');
        setDefaultHaikuModel('');
      }

      // Auto-match preset based on baseUrl.
      const baseUrlForMatch = provider?.baseUrl ?? initialValues?.baseUrl ?? '';
      const matched = presets.find((p) => p.baseUrl === baseUrlForMatch);
      setSelectedPresetId(matched?.id ?? 'custom');
    }
  }, [open, provider, initialValues, presets]);

  const handlePresetSelect = (presetId: string | null) => {
    if (!presetId) return;
    setSelectedPresetId(presetId);

    if (presetId === 'custom') {
      return;
    }

    const preset = presets.find((p) => p.id === presetId);
    if (!preset) return;

    setBaseUrl(preset.baseUrl);
    setName((prev) => (prev.trim() ? prev : t(preset.name)));

    if (preset.defaultModels?.sonnet) {
      setDefaultSonnetModel((prev) => (prev.trim() ? prev : (preset.defaultModels?.sonnet ?? '')));
    }
    if (preset.defaultModels?.opus) {
      setDefaultOpusModel((prev) => (prev.trim() ? prev : (preset.defaultModels?.opus ?? '')));
    }
    if (preset.defaultModels?.haiku) {
      setDefaultHaikuModel((prev) => (prev.trim() ? prev : (preset.defaultModels?.haiku ?? '')));
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !baseUrl.trim() || !authToken.trim()) {
      return;
    }

    const presetAuthType =
      selectedPreset?.authType === 'api_key' || selectedPreset?.authType === 'auth_token'
        ? selectedPreset.authType
        : undefined;

    const providerData: ClaudeProvider = {
      id: provider?.id ?? crypto.randomUUID(),
      ...(provider && { enabled: provider.enabled, displayOrder: provider.displayOrder }),
      name: name.trim(),
      baseUrl: baseUrl.trim(),
      authToken: authToken.trim(),
      authType: presetAuthType ?? provider?.authType,
      model: model.trim() || undefined,
      smallFastModel: smallFastModel.trim() || undefined,
      defaultSonnetModel: defaultSonnetModel.trim() || undefined,
      defaultOpusModel: defaultOpusModel.trim() || undefined,
      defaultHaikuModel: defaultHaikuModel.trim() || undefined,
    };

    if (isEditing) {
      updateClaudeProvider(provider.id, providerData);
    } else {
      addClaudeProvider(providerData);
    }

    markClaudeProviderSwitch(providerData);
    const success = await window.electronAPI.claudeProvider.apply(providerData);
    if (!success) {
      clearClaudeProviderSwitch();
      toastManager.add({ type: 'error', title: t('Switch failed') });
      return;
    }

    queryClient.invalidateQueries({ queryKey: ['claude-settings'] });
    toastManager.add({
      type: 'success',
      title: t('Provider switched'),
      description: providerData.name,
    });
    onOpenChange(false);
  };

  const isValid = name.trim() && baseUrl.trim() && authToken.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPopup zIndexLevel="nested" className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? t('Edit Provider') : t('Add Provider')}</DialogTitle>
          <DialogDescription>{t('Configure Claude API provider settings')}</DialogDescription>
        </DialogHeader>

        <DialogPanel className="space-y-5">
          {/* Preset selector */}
          <div className="space-y-2">
            <span className="text-sm font-medium">{t('Preset')}</span>
            <Select value={selectedPresetId} onValueChange={handlePresetSelect}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder={t('Quick select a preset')}>
                  {selectedPreset ? (
                    <div className="flex items-center gap-2">
                      <span>{t(selectedPreset.name)}</span>
                      {selectedPreset.tags?.includes('recommended') && (
                        <Badge variant="secondary" className="text-xs">
                          {t('Recommended')}
                        </Badge>
                      )}
                    </div>
                  ) : (
                    <span>{t('Custom')}</span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectPopup
                className="max-h-80"
                zIndex={Z_INDEX.TOOLTIP}
                alignItemWithTrigger={false}
              >
                {china.length > 0 && (
                  <SelectGroup>
                    <SelectGroupLabel>{t('China Available')}</SelectGroupLabel>
                    {china.map((preset) => (
                      <SelectItem key={preset.id} value={preset.id}>
                        <div className="flex items-center gap-2">
                          <span>{t(preset.name)}</span>
                          {preset.tags?.includes('recommended') && (
                            <Badge variant="secondary" className="text-xs">
                              {t('Recommended')}
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                )}
                {global.length > 0 && (
                  <>
                    <SelectSeparator />
                    <SelectGroup>
                      <SelectGroupLabel>{t('Global')}</SelectGroupLabel>
                      {global.map((preset) => (
                        <SelectItem key={preset.id} value={preset.id}>
                          {t(preset.name)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </>
                )}
                {local.length > 0 && (
                  <>
                    <SelectSeparator />
                    <SelectGroup>
                      <SelectGroupLabel>{t('Local Deployment')}</SelectGroupLabel>
                      {local.map((preset) => (
                        <SelectItem key={preset.id} value={preset.id}>
                          {t(preset.name)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </>
                )}
                <SelectSeparator />
                <SelectItem value="custom">{t('Custom')}</SelectItem>
              </SelectPopup>
            </Select>
          </div>

          {/* Basic configuration */}
          <div className="space-y-4 rounded-lg border bg-muted/30 p-4 dark:bg-muted/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{t('Basic Configuration')}</span>
              {selectedPreset?.website && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5 text-xs"
                  onClick={() => window.electronAPI.shell.openExternal(selectedPreset.website!)}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {selectedPreset.authType === 'none' ? t('Learn More') : t('Get API Key')}
                </Button>
              )}
            </div>

            <Field>
              <FieldLabel>{t('Name')} *</FieldLabel>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('e.g., Official API')}
              />
            </Field>

            <Field>
              <FieldLabel>{t('Base URL')} *</FieldLabel>
              <Input
                value={baseUrl}
                onChange={(e) => {
                  const next = e.target.value;
                  setBaseUrl(next);
                  const matched = presets.find((p) => p.baseUrl === next.trim());
                  setSelectedPresetId(matched?.id ?? 'custom');
                }}
                placeholder={selectedPreset?.baseUrl ?? 'https://api.anthropic.com'}
              />
            </Field>

            <Field>
              <FieldLabel>{t('Auth Token')} *</FieldLabel>
              <div className="relative w-full">
                <Input
                  type={showToken ? 'text' : 'password'}
                  value={authToken}
                  onChange={(e) => setAuthToken(e.target.value)}
                  placeholder={selectedPreset?.authTokenPlaceholder ?? 'sk-ant-...'}
                  className="pr-10"
                />
                <button
                  type="button"
                  aria-label={showToken ? 'Hide token' : 'Show token'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setShowToken(!showToken)}
                >
                  {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>
          </div>

          {/* Model configuration (collapsible) */}
          <Collapsible>
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium transition-colors hover:bg-accent/50">
              <div className="flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-muted-foreground" />
                <ChevronRight className="h-4 w-4 transition-transform duration-200 [[data-state=open]_&]:rotate-90" />
                <span>{t('Model Configuration')}</span>
              </div>
              <Badge variant="outline" className="text-xs">
                {t('Optional')}
              </Badge>
            </CollapsibleTrigger>
            <CollapsiblePanel>
              <div className="space-y-4 pt-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel>{t('Model')}</FieldLabel>
                    <Input
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="opus / sonnet / haiku"
                    />
                  </Field>
                  <Field>
                    <FieldLabel>{t('Small/Fast Model')}</FieldLabel>
                    <Input
                      value={smallFastModel}
                      onChange={(e) => setSmallFastModel(e.target.value)}
                      placeholder="claude-3-haiku-..."
                    />
                  </Field>
                  <Field>
                    <FieldLabel>{t('Sonnet Model')}</FieldLabel>
                    <Input
                      value={defaultSonnetModel}
                      onChange={(e) => setDefaultSonnetModel(e.target.value)}
                      placeholder="claude-sonnet-4-..."
                    />
                  </Field>
                  <Field>
                    <FieldLabel>{t('Opus Model')}</FieldLabel>
                    <Input
                      value={defaultOpusModel}
                      onChange={(e) => setDefaultOpusModel(e.target.value)}
                      placeholder="claude-opus-4-..."
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel>{t('Haiku Model')}</FieldLabel>
                  <Input
                    value={defaultHaikuModel}
                    onChange={(e) => setDefaultHaikuModel(e.target.value)}
                    placeholder="claude-3-haiku-..."
                  />
                </Field>
              </div>
            </CollapsiblePanel>
          </Collapsible>
        </DialogPanel>

        <DialogFooter variant="bare">
          <DialogClose render={<Button variant="outline">{t('Cancel')}</Button>} />
          <Button onClick={handleSave} disabled={!isValid}>
            {isEditing ? t('Save') : t('Add')}
          </Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
