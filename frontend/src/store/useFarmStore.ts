import { create } from 'zustand';
import { FarmContext, PredictionResult } from '../types/FarmContext';

import { WeatherData } from '../lib/weather';

interface FarmState {
    context: FarmContext;
    prediction: PredictionResult | null;
    weather: WeatherData | null;
    setLanguage: (lang: FarmContext['language']) => void;
    setWeather: (data: WeatherData) => void;
    updateContext: (updates: Partial<FarmContext>) => void;
    updateDeepContext: (section: keyof FarmContext, updates: any) => void;
    runPrediction: () => void;
    reset: () => void;
}

const initialContext: FarmContext = {
    language: 'en',
    location: { state: 'Telangana', district: 'Adilabad' },
    crop: { name: 'Cotton', acreage: 2.0 },
    soil: { type: 'red', nitrogenLevel: 'medium' },
    irrigation: { method: 'flood', frequencyDays: 7 },
    inputs: {
        fertilizers: ['Urea'],
        fertilizerDosages: { 'Urea': 50 },
        pesticides: []
    }
};

export const useFarmStore = create<FarmState>((set, get) => ({
    context: initialContext,
    prediction: null,
    weather: null,

    setLanguage: (lang) => set((state) => ({
        context: { ...state.context, language: lang }
    })),

    setWeather: (data) => set({ weather: data }),

    updateContext: (updates) => set((state) => ({
        context: { ...state.context, ...updates }
    })),

    updateDeepContext: (section, updates) => set((state) => ({
        context: {
            ...state.context,
            [section]: { ...(state.context[section] as any), ...updates }
        }
    })),

    runPrediction: async () => {
        const { context } = get();
        try {
            const response = await fetch('http://localhost:3000/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(context)
            });
            const result = await response.json();
            set({ prediction: result });
        } catch (error) {
            console.error("Failed to fetch prediction:", error);
        }
    },

    reset: () => set({ context: initialContext, prediction: null })
}));
