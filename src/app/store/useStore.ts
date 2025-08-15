import { create } from 'zustand';

interface Provider {
  name: string;
  documents: File[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface AppState {
  currentStep: string;
  setCurrentStep: (step: string) => void;
  providersData: Provider[];
  setProvidersData: (data: Provider[]) => void;
  faqsData: FAQ[];
  setFaqsData: (data: FAQ[]) => void;
  completedSteps: string[];
  setCompletedSteps: (steps: string[]) => void;
}

export const useStore = create<AppState>((set: (arg0: { currentStep?: any; providersData?: any; faqsData?: any; completedSteps?: any; }) => any) => ({
  currentStep: 'welcome',
  setCurrentStep: (step: any) => set({ currentStep: step }),
  providersData: [],
  setProvidersData: (data: any) => set({ providersData: data }),
  faqsData: [],
  setFaqsData: (data: any) => set({ faqsData: data }),
  completedSteps: [],
  setCompletedSteps: (steps: any) => set({ completedSteps: steps }),
}));