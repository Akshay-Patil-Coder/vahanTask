'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FormState {
  registrationType: 'R' | 'A' | null;
  registrationNumber: string;
  selectedState: string;
  selectedRto: string;
  privacyAccepted: boolean;
}

interface AppContextType {
  formState: FormState;
  setFormState: (state: Partial<FormState>) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [formState, setFormState] = useState<FormState>({
    registrationType: null,
    registrationNumber: '',
    selectedState: '',
    selectedRto: '',
    privacyAccepted: false,
  });

  const [fontSize, setFontSize] = useState(16);

  const updateFormState = (newState: Partial<FormState>) => {
    setFormState(prev => ({ ...prev, ...newState }));
  };

  return (
    <AppContext.Provider value={{ formState, setFormState: updateFormState, fontSize, setFontSize }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
