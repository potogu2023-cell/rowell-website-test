import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface ConsentDialogProps {
  onConsent: (mode: 'standard' | 'privacy') => void;
  onSkip: () => void;
}

const STANDARD_POINTS = ['standard_point_1', 'standard_point_2', 'standard_point_3', 'standard_point_4'];
const PRIVACY_POINTS = ['privacy_point_1', 'privacy_point_2', 'privacy_point_3', 'privacy_point_4'];
const DETAIL_ROWS: Array<[string, string]> = [
  ['enc_label', 'enc_value'],
  ['retention_label', 'retention_value'],
  ['access_label', 'access_value'],
  ['gdpr_label', 'gdpr_value'],
  ['rights_label', 'rights_value'],
  ['sharing_label', 'sharing_value'],
];

// Consent copy is legal text, so it lives in the locale files next to the rest of
// the interface rather than in this component: a visitor who reads Arabic should
// not be asked to accept terms written in English.
export default function ConsentDialog({ onConsent, onSkip }: ConsentDialogProps) {
  const [selectedMode, setSelectedMode] = useState<'standard' | 'privacy'>('standard');
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useTranslation();

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            {t('consent.title')}
          </DialogTitle>
          <DialogDescription>
            {t('consent.subtitle')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <RadioGroup value={selectedMode} onValueChange={(value) => setSelectedMode(value as 'standard' | 'privacy')}>
            {/* Standard Mode */}
            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <RadioGroupItem value="standard" id="standard" />
              <Label htmlFor="standard" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2 font-semibold mb-1">
                  <Eye className="w-4 h-4 text-blue-600" />
                  {t('consent.standard_label')}
                </div>
                <p className="text-sm text-gray-600">
                  {t('consent.standard_body')}
                </p>
                <div className="mt-2 text-xs text-gray-500 space-y-1">
                  {STANDARD_POINTS.map((key) => (
                    <div key={key}>✅ {t(`consent.${key}`)}</div>
                  ))}
                </div>
              </Label>
            </div>

            {/* Privacy Mode */}
            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <RadioGroupItem value="privacy" id="privacy" />
              <Label htmlFor="privacy" className="flex-1 cursor-pointer">
                <div className="flex items-center gap-2 font-semibold mb-1">
                  <EyeOff className="w-4 h-4 text-green-600" />
                  {t('consent.privacy_label')}
                </div>
                <p className="text-sm text-gray-600">
                  {t('consent.privacy_body')}
                </p>
                <div className="mt-2 text-xs text-gray-500 space-y-1">
                  {PRIVACY_POINTS.map((key, index) => (
                    <div key={key}>{index < 2 ? '✅' : '⚠️'} {t(`consent.${key}`)}</div>
                  ))}
                </div>
              </Label>
            </div>
          </RadioGroup>

          {/* Show Details Toggle */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-sm text-blue-600 hover:underline"
          >
            {showDetails ? t('consent.hide_details') : t('consent.show_details')}
          </button>

          {/* Technical Details */}
          {showDetails && (
            <div className="bg-gray-50 p-4 rounded-lg text-sm space-y-2">
              <h4 className="font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                {t('consent.protection_title')}
              </h4>

              <div className="space-y-2 text-gray-700">
                {DETAIL_ROWS.map(([labelKey, valueKey]) => (
                  <p key={labelKey}>
                    <strong>{t(`consent.${labelKey}`)}</strong> {t(`consent.${valueKey}`)}
                  </p>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t">
                <p className="text-xs text-gray-600">
                  <strong>{t('consent.disclaimer_label')}</strong> {t('consent.disclaimer_value')}
                </p>
              </div>
            </div>
          )}

          {/* Legal Notice */}
          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-xs text-gray-700">
            <p className="font-semibold mb-1">{t('consent.legal_title')}</p>
            <p>{t('consent.legal_body')}</p>
          </div>
        </div>

        <DialogFooter className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={onSkip}
            className="text-gray-600"
          >
            {t('consent.skip')}
          </Button>
          <Button
            onClick={() => onConsent(selectedMode)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {selectedMode === 'standard' ? t('consent.continue_standard') : t('consent.continue_privacy')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
