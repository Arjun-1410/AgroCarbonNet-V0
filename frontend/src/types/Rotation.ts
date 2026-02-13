export interface RotationYear {
    crop: string;
    season: string;
    yield: string;
    water: string;
    carbon: string;
    nitrogen: number; // e.g. -20 (depletes) or +50 (fixes)
    pests: string;
    cost: number; // Usage cost in Rupees
    benefit?: string;
    recommendation?: string;
}

export interface RotationImpact {
    // Rotation Totals
    totalWater_rotation: string;
    totalCarbon_rotation: string;
    totalCost_rotation: string;
    totalYield_rotation: string;

    // Monoculture Totals
    totalWater_monoculture: string;
    totalCarbon_monoculture: string;
    totalCost_monoculture: string;
    totalYield_monoculture: string;

    // Savings
    waterSaved: string;
    carbonReduced: string;
    costSaved: string;
    yieldChange: string;
}

export interface RotationReasoning {
    soilBenefit: string;
    pestControl: string;
    diseaseControl: string;
    economicBenefit: string;
}

export interface RotationPlan {
    currentCrop: string;
    soilType: string;
    region: string;
    year1: RotationYear;
    year2: RotationYear;
    year3: RotationYear;
    impact: RotationImpact;
    whyItWorks: RotationReasoning;
}
