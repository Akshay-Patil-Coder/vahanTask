'use client';

import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/lib/context';
import { Button } from '@/components/ui/button';

export default function AccessibilityControls() {
  const { i18n } = useTranslation();
  const { fontSize, setFontSize } = useAppContext();

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const handleFontSize = (delta: number) => {
    const newSize = Math.max(12, Math.min(24, fontSize + delta));
    setFontSize(newSize);
    document.documentElement.style.fontSize = `${newSize}px`;
  };

  return (
    <div className="flex items-center gap-2 flex-wrap justify-end">
      <div className="flex gap-1">
        <Button
          onClick={() => handleLanguageChange('en')}
          variant={i18n.language === 'en' ? 'default' : 'outline'}
          size="sm"
          className="text-xs"
        >
          ENG
        </Button>
        <Button
          onClick={() => handleLanguageChange('hi')}
          variant={i18n.language === 'hi' ? 'default' : 'outline'}
          size="sm"
          className="text-xs"
        >
          HI
        </Button>
      </div>
      <div className="flex gap-1">
        <Button onClick={() => handleFontSize(-2)} size="sm" variant="outline" className="text-xs">
          A-
        </Button>
        <Button onClick={() => handleFontSize(2)} size="sm" variant="outline" className="text-xs">
          A+
        </Button>
      </div>
    </div>
  );
}
