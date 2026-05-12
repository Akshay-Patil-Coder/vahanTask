'use client';

import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/lib/context';
import AccessibilityControls from './accessibility-controls';
import Image from 'next/image';

export default function Header() {
  const { t } = useTranslation();
  const { fontSize } = useAppContext();

  return (
    <header
      className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-4 px-4 md:py-6 md:px-8"
      style={{ fontSize: `${fontSize}px` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-700 font-bold text-sm">🇮🇳</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white text-pretty">
                {t('header.title')}
              </h1>
              <p className="text-sm md:text-base text-blue-100">{t('header.subtitle')}</p>
              <p className="text-xs md:text-sm font-semibold text-blue-100 mt-1">
                {t('header.ministry')}
              </p>
            </div>
          </div>
          <AccessibilityControls />
        </div>
      </div>
    </header>
  );
}
