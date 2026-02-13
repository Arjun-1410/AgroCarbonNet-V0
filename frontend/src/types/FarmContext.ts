export interface FarmContext {
    language: 'en' | 'te' | 'hi';
    location: {
        state: string;
        district?: string;
        lat?: number;
        lng?: number;
    };
    crop: {
        name: string;
        variety?: string;
        sowingDate?: string;
        acreage: number;
    };
    soil: {
        type: 'red' | 'black' | 'alluvial' | 'clay' | 'sandy' | 'loamy' | 'unknown';
        nitrogenLevel?: 'low' | 'medium' | 'high';
        phLevel?: number;
    };
    irrigation: {
        method: 'rainfed' | 'flood' | 'drip' | 'sprinkler' | 'canal';
        frequencyDays: number;
    };
    inputs: {
        fertilizers: string[]; // e.g., 'Urea', 'DAP'
        fertilizerDosages?: Record<string, number>; // kg/acre for each fertilizer
        pesticides: string[]; // e.g., 'Endosulfan'
    };
}

export interface PredictionResult {
    yield: {
        predictedAmount: number;
        unit: string;
        confidenceScore: number;
        comparisonToAverage: number; // percentage
    };
    sustainability: {
        score: number; // 0-100
        carbonFootprint: {
            value: number; // kg CO2e per acre
            rating: 'low' | 'medium' | 'high';
        };
        waterUsage: {
            value: number; // Liters per acre (estimated)
            rating: 'efficient' | 'moderate' | 'high';
        };
    };
    risks: Array<{
        severity: 'low' | 'medium' | 'high';
        category: 'pest' | 'water' | 'nutrient' | 'market';
        description: string;
    }>;
    explanation: string;
    detailedAnalysis: {
        observation: string;
        improvementStrategy: string;
        futurePreparedness: string;
    };
    impact: {
        waterSaved: number; // Liters
        yieldImprovement: number; // Percentage
        carbonCreditPotential: number; // Currency
    };
    recommendations: string[];
}


