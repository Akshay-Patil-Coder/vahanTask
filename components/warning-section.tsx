'use client';

import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle, XCircle, Download } from 'lucide-react';

export default function WarningSection() {
  const { t } = useTranslation();

  return (
    <div className="md:col-span-1">
      <div className="bg-gradient-to-b from-teal-700 to-teal-800 text-white rounded-lg overflow-hidden shadow-lg">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle size={28} className="flex-shrink-0" />
            <h2 className="text-2xl font-bold">{t('warning.beware')}</h2>
          </div>

          <div className="space-y-4 mb-6">
            <p className="text-sm leading-relaxed">{t('warning.vehicleServices')}</p>

            {/* Do's Section */}
            <div className="bg-teal-600 bg-opacity-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={20} />
                <span className="font-bold text-lg">{t('warning.do')}</span>
              </div>
              <p className="text-sm ml-7">{t('warning.always')}</p>
            </div>

            {/* Don'ts Section */}
            <div className="bg-red-600 bg-opacity-30 p-4 rounded-lg border border-red-400">
              <div className="flex items-center gap-2 mb-2">
                <XCircle size={20} />
                <span className="font-bold text-lg">{t('warning.dont')}</span>
              </div>
              <p className="text-sm ml-7">{t('warning.suspicious')}</p>
            </div>
          </div>

          {/* App Links */}
          <div className="space-y-3">
            <p className="text-xs text-teal-100 mb-3">Download official apps:</p>
            <button className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition">
              <Download size={20} />
              <span>Google Play</span>
            </button>
            <button className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition">
              <Download size={20} />
              <span>App Store</span>
            </button>
          </div>
        </div>

        {/* Decorative Car Image */}
        <div className="h-24 bg-gradient-to-r from-teal-600 to-teal-700 flex items-center justify-center">
          <div className="text-6xl">🚗✅</div>
        </div>
      </div>
    </div>
  );
}
