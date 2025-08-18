import { create } from 'zustand';

interface Sponsor {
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
  sponsorsData: Sponsor[];
  setSponsorsData: (data: Sponsor[]) => void;
  faqsData: FAQ[];
  setFaqsData: (data: FAQ[]) => void;
  completedSteps: string[];
  setCompletedSteps: (steps: string[]) => void;
  refinementData: { [key: string]: any };
  setRefinementData: (slug: string, data: any) => void;
  refineFormModes: { [key: string]: boolean };
  setRefineFormMode: (slug: string, mode: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  currentStep: 'overview',
  setCurrentStep: (step) => set({ currentStep: step }),
  sponsorsData: [],
  setSponsorsData: (data) => set({ sponsorsData: data }),
  faqsData: [],
  setFaqsData: (data) => set({ faqsData: data }),
  completedSteps: [],
  setCompletedSteps: (steps) => set({ completedSteps: steps }),
  refinementData: {},
  setRefinementData: (slug, data) => set((state) => ({
    refinementData: { ...state.refinementData, [slug]: data },
  })),
  refineFormModes: {},
  setRefineFormMode: (slug, mode) => set((state) => ({
    refineFormModes: { ...state.refineFormModes, [slug]: mode },
  })),
}));