import { create } from 'zustand';

interface FormData {
  jobName: string;
  url: string;
  category: string;
  filters: Record<string, boolean>;
  timeRangeType: string;
  timeRangeValue: number;
  customDateFrom?: string;
  customDateTo?: string;
  scheduleType: string;
  proxyType: string;
  proxyCountry: string;
  rotateUserAgents: boolean;
  randomDelays: boolean;
  stealthMode: boolean;
  bypassJsDetection: boolean;
  maxRequestsPerMin: number;
}

interface ScrapingStore {
  step: number;
  formData: FormData;
  setStep: (step: number) => void;
  setFormData: (field: keyof FormData, value: any) => void;
  setFormDataBulk: (data: Partial<FormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialFormData: FormData = {
  jobName: '',
  url: '',
  category: 'custom',
  filters: {},
  timeRangeType: 'days',
  timeRangeValue: 7,
  scheduleType: 'one-time',
  proxyType: 'none',
  proxyCountry: 'us',
  rotateUserAgents: true,
  randomDelays: true,
  stealthMode: true,
  bypassJsDetection: false,
  maxRequestsPerMin: 60,
};

export const useScrapingStore = create<ScrapingStore>((set) => ({
  step: 1,
  formData: initialFormData,
  
  setStep: (step) => set({ step }),
  
  setFormData: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
    })),
  
  setFormDataBulk: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),
  
  nextStep: () =>
    set((state) => ({
      step: Math.min(state.step + 1, 4),
    })),
  
  prevStep: () =>
    set((state) => ({
      step: Math.max(state.step - 1, 1),
    })),
  
  reset: () =>
    set({
      step: 1,
      formData: initialFormData,
    }),
}));
