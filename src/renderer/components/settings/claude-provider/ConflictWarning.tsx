import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useI18n } from '@/i18n';

export function ConflictWarning() {
  const { t } = useI18n();

  return (
    <Alert variant="warning">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>{t('Configuration Conflict Risk')}</AlertTitle>
      <AlertDescription className="text-xs">
        <p>
          {t(
            'LingShu modifies ~/.claude/settings.json directly. Using other config managers may cause conflicts.'
          )}
        </p>
        <p className="mt-1 font-medium">
          {t('Recommendation: Use only one config manager at a time.')}
        </p>
      </AlertDescription>
    </Alert>
  );
}
