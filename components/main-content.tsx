'use client';

import { useAppContext } from '@/lib/context';
import FormSection from './form-section';
import WarningSection from './warning-section';
import IndiaMap from './india-map';

export default function MainContent() {
  const { fontSize } = useAppContext();

  return (
    <main className="flex-1 bg-gray-50" style={{ fontSize: `${fontSize}px` }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Sidebar - Form */}
          <FormSection />

          {/* Center - Warning Banner */}
          <WarningSection />

          {/* Right Sidebar - India Map */}
          <IndiaMap />
        </div>
      </div>
    </main>
  );
}
