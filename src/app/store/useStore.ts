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

export const useStore = create<AppState>((set) => ({
  currentStep: 'overview',
  setCurrentStep: (step) => set({ currentStep: step }),
  providersData: [],
  setProvidersData: (data) => set({ providersData: data }),
  faqsData: [],
  setFaqsData: (data) => set({ faqsData: data }),
  completedSteps: [],
  setCompletedSteps: (steps) => set({ completedSteps: steps }),
}));