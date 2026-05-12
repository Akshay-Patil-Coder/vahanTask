'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../lib/i18n';
import { AppProvider } from '@/lib/context';
import Header from '@/components/header';
import Navigation from '@/components/navigation';
import MainContent from '@/components/main-content';
import Footer from '@/components/footer';

function PageContent() {
  const { i18n } = useTranslation();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (i18n.isInitialized) {
      setIsInitialized(true);
    }
  }, [i18n]);

  if (!isInitialized) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Header />
      <Navigation />
      <MainContent />
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <PageContent />
    </AppProvider>
  );
}
