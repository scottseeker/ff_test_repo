"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface Provider {
  name: string;
  documents: File[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface AppContextType {
  currentStep: string;
  setCurrentStep: (step: string) => void;
  providersData: Provider[];
  setProvidersData: (data: Provider[]) => void;
  faqsData: FAQ[];
  setFaqsData: (data: FAQ[]) => void;
  completedSteps: string[];
  setCompletedSteps: (steps: string[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState("welcome");
  const [providersData, setProvidersData] = useState<Provider[]>([]);
  const [faqsData, setFaqsData] = useState<FAQ[]>([]);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  return (
    <AppContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        providersData,
        setProvidersData,
        faqsData,
        setFaqsData,
        completedSteps,
        setCompletedSteps,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (undefined === context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}