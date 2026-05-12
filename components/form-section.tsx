'use client';

import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AlertCircle } from 'lucide-react';

// State and RTO data
const STATES = [
  { code: 'AN', name: 'Andaman & Nicobar Island' },
  { code: 'AP', name: 'Andhra Pradesh' },
  { code: 'AR', name: 'Arunachal Pradesh' },
  { code: 'AS', name: 'Assam' },
  { code: 'BR', name: 'Bihar' },
  { code: 'CH', name: 'Chandigarh' },
  { code: 'CG', name: 'Chhattisgarh' },
  { code: 'DL', name: 'Delhi' },
  { code: 'GA', name: 'Goa' },
  { code: 'GJ', name: 'Gujarat' },
  { code: 'HR', name: 'Haryana' },
  { code: 'HP', name: 'Himachal Pradesh' },
  { code: 'JK', name: 'Jammu and Kashmir' },
  { code: 'JH', name: 'Jharkhand' },
  { code: 'KA', name: 'Karnataka' },
  { code: 'KL', name: 'Kerala' },
  { code: 'LA', name: 'Ladakh' },
  { code: 'MP', name: 'Madhya Pradesh' },
  { code: 'MH', name: 'Maharashtra' },
  { code: 'MN', name: 'Manipur' },
  { code: 'ML', name: 'Meghalaya' },
  { code: 'MZ', name: 'Mizoram' },
  { code: 'NL', name: 'Nagaland' },
  { code: 'OR', name: 'Odisha' },
  { code: 'PY', name: 'Puducherry' },
  { code: 'PB', name: 'Punjab' },
  { code: 'RJ', name: 'Rajasthan' },
  { code: 'SK', name: 'Sikkim' },
  { code: 'TN', name: 'Tamil Nadu' },
  { code: 'TG', name: 'Telangana' },
  { code: 'TR', name: 'Tripura' },
  { code: 'UP', name: 'Uttar Pradesh' },
  { code: 'UK', name: 'Uttarakhand' },
  { code: 'WB', name: 'West Bengal' },
];

const RTO_MAP: { [key: string]: Array<{ code: string; name: string }> } = {
  DL: [
    { code: 'DL01', name: 'RTO Delhi - Zone 1' },
    { code: 'DL02', name: 'RTO Delhi - Zone 2' },
  ],
  MH: [
    { code: 'MH01', name: 'RTO Mumbai' },
    { code: 'MH02', name: 'RTO Pune' },
    { code: 'MH03', name: 'RTO Nagpur' },
  ],
  KA: [
    { code: 'KA01', name: 'RTO Bangalore' },
    { code: 'KA02', name: 'RTO Mysore' },
  ],
  TN: [
    { code: 'TN01', name: 'RTO Chennai' },
    { code: 'TN02', name: 'RTO Coimbatore' },
  ],
  GJ: [
    { code: 'GJ01', name: 'RTO Ahmedabad' },
    { code: 'GJ02', name: 'RTO Surat' },
  ],
  UP: [
    { code: 'UP01', name: 'RTO Lucknow' },
    { code: 'UP02', name: 'RTO Kanpur' },
  ],
};

export default function FormSection() {
  const { t } = useTranslation();
  const { formState, setFormState } = useAppContext();
  const [registrationType, setRegistrationType] = useState<'R' | 'A' | null>(null);

  const rtosForState = useMemo(() => {
    return RTO_MAP[formState.selectedState] || [];
  }, [formState.selectedState]);

  const isFormValid =
    registrationType &&
    (registrationType === 'R'
      ? formState.registrationNumber.length > 0
      : formState.selectedState && formState.selectedRto) &&
    formState.privacyAccepted;

  const handleRegistrationTypeChange = (type: 'R' | 'A') => {
    setRegistrationType(type);
    setFormState({ registrationType: type });
  };

  const handleStateChange = (stateCode: string) => {
    setFormState({
      selectedState: stateCode,
      selectedRto: '', // Reset RTO when state changes
    });
  };

  const handleSubmit = () => {
    if (isFormValid) {
      console.log('[v0] Form submitted:', formState);
    }
  };

  return (
    <div className="md:col-span-1">
      <Card className="p-6 bg-white border-teal-600 border-2">
        <h2 className="text-xl font-bold text-teal-700 mb-6">{t('form.chooseOption')}</h2>

        {/* Registration Type Selection */}
        <div className="space-y-4 mb-6">
          <button
            onClick={() => handleRegistrationTypeChange('R')}
            className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
              registrationType === 'R'
                ? 'border-teal-600 bg-teal-50'
                : 'border-gray-200 bg-white hover:border-teal-300'
            }`}
          >
            <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              📋
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">{t('form.vehicleReg')}</div>
              <div className="text-xs text-gray-600">By registration number</div>
            </div>
          </button>

          <button
            onClick={() => handleRegistrationTypeChange('A')}
            className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
              registrationType === 'A'
                ? 'border-teal-600 bg-teal-50'
                : 'border-gray-200 bg-white hover:border-teal-300'
            }`}
          >
            <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
              🏛️
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-800">{t('form.authority')}</div>
              <div className="text-xs text-gray-600">By registering authority</div>
            </div>
          </button>
        </div>

        {/* Conditional Form Fields */}
        {registrationType === 'R' && (
          <div className="mb-6">
            <Input
              placeholder={t('form.enterRegNo')}
              maxLength={10}
              value={formState.registrationNumber}
              onChange={(e) => setFormState({ registrationNumber: e.target.value })}
              className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-teal-600"
            />
          </div>
        )}

        {registrationType === 'A' && (
          <>
            <div className="mb-4">
              <Select value={formState.selectedState} onValueChange={handleStateChange}>
                <SelectTrigger className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-teal-600">
                  <SelectValue placeholder={t('form.selectState')} />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {STATES.map((state) => (
                    <SelectItem key={state.code} value={state.code}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {formState.selectedState && (
              <div className="mb-6">
                <Select
                  value={formState.selectedRto}
                  onValueChange={(value) => setFormState({ selectedRto: value })}
                  disabled={rtosForState.length === 0}
                >
                  <SelectTrigger className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-teal-600 disabled:opacity-50">
                    <SelectValue placeholder={t('form.selectRto')} />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {rtosForState.map((rto) => (
                      <SelectItem key={rto.code} value={rto.code}>
                        {rto.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {rtosForState.length === 0 && (
                  <p className="text-xs text-gray-500 mt-2">RTOs not available for this state</p>
                )}
              </div>
            )}
          </>
        )}

        {/* Privacy Checkbox */}
        <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-start gap-3">
            <Checkbox
              id="privacy"
              checked={formState.privacyAccepted}
              onCheckedChange={(checked) => setFormState({ privacyAccepted: checked as boolean })}
              className="mt-1"
            />
            <label htmlFor="privacy" className="text-sm text-gray-700 cursor-pointer">
              {t('form.privacy')}
              <a href="#" className="font-bold text-red-600 hover:underline">
                {' '}
                {t('form.privacyPolicy')}
              </a>
              {' '}and{' '}
              <a href="#" className="font-bold text-red-600 hover:underline">
                {t('form.termsOfService')}
              </a>{' '}
              {t('form.forProcessing')}
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {t('form.proceed')}
        </Button>
      </Card>
    </div>
  );
}
