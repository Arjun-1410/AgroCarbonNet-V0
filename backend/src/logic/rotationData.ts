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

export const ROTATION_DATABASE: Record<string, RotationPlan> = {
    // 1. COTTON Rotation
    "cotton-red": {
        currentCrop: "Cotton",
        soilType: "Red Soil",
        region: "Telangana",
        year1: {
            crop: "Cotton",
            season: "Kharif (Jun-Oct)",
            yield: "2400 kg",
            water: "3000k L",
            carbon: "375 kg CO2e/acre",
            nitrogen: -20,
            pests: "Bollworms, whiteflies",
            cost: 3000,
            recommendation: "Use Pheromone traps"
        },
        year2: {
            crop: "Chickpea",
            season: "Rabi (Oct-Feb)",
            yield: "1800 kg",
            water: "1200k L",
            carbon: "150 kg CO2e/acre",
            nitrogen: 50,
            pests: "Low risk",
            cost: 1000,
            benefit: "Breaks pest cycle, enriches soil"
        },
        year3: {
            crop: "Wheat",
            season: "Rabi (Oct-Feb)",
            yield: "2500 kg",
            water: "1800k L",
            carbon: "200 kg CO2e/acre",
            nitrogen: 0,
            pests: "Medium risk",
            cost: 1500,
            benefit: "Benefits from legume nitrogen"
        },
        impact: {
            totalWater_rotation: "6000k L",
            totalCarbon_rotation: "725 kg",
            totalCost_rotation: "5500",
            totalYield_rotation: "6700 kg",

            totalWater_monoculture: "9000k L",
            totalCarbon_monoculture: "1125 kg",
            totalCost_monoculture: "9000",
            totalYield_monoculture: "7200 kg",

            waterSaved: "3000k L",
            carbonReduced: "400 kg",
            costSaved: "3500",
            yieldChange: "-7% (higher quality)"
        },
        whyItWorks: {
            soilBenefit: "Legume (Chickpea) adds nitrogen (+50kg) naturally via symbiotic bacteria",
            pestControl: "Cotton bollworms don't eat Chickpea/Wheat - breaks pest cycle",
            diseaseControl: "Prevents soil-borne fungal diseases from monoculture",
            economicBenefit: "Year 2-3 need less fertilizer due to legume nitrogen"
        }
    },

    // 2. RICE Rotation
    "rice-red": {
        currentCrop: "Rice",
        soilType: "Red Soil", // Also applicable for Clay/Alluvial mapped internally
        region: "Telangana",
        year1: {
            crop: "Rice",
            season: "Kharif (Jun-Nov)",
            yield: "2400 kg",
            water: "5000k L",
            carbon: "800 kg CO2e",
            nitrogen: -30,
            pests: "Stem Borer",
            cost: 4000
        },
        year2: {
            crop: "Soybean",
            season: "Kharif (Jun-Sep)",
            yield: "1200 kg",
            water: "2000k L",
            carbon: "200 kg CO2e",
            nitrogen: 60,
            pests: "Low",
            cost: 1500,
            benefit: "Fixes N (+60 kg), breaks pests"
        },
        year3: {
            crop: "Wheat",
            season: "Rabi (Nov-Mar)",
            yield: "2000 kg",
            water: "1500k L",
            carbon: "200 kg CO2e",
            nitrogen: -10,
            pests: "Rust (manageable)",
            cost: 2500
        },
        impact: {
            totalWater_rotation: "8500k L",
            totalCarbon_rotation: "1200 kg",
            totalCost_rotation: "8000",
            totalYield_rotation: "5600 kg",

            totalWater_monoculture: "15000k L",
            totalCarbon_monoculture: "2400 kg",
            totalCost_monoculture: "12000",
            totalYield_monoculture: "7200 kg",

            waterSaved: "7700k L",
            carbonReduced: "1200 kg",
            costSaved: "4000",
            yieldChange: "Varied Mix"
        },
        whyItWorks: {
            soilBenefit: "Soybean adds +60kg N/acre, restoring fertility",
            pestControl: "Breaks Stem Borer lifecycle which requires continuous paddy",
            diseaseControl: "Aerobic conditions in Year 2/3 kill anaerobic pathogens",
            economicBenefit: "Lower water pumping costs and fertilizer savings"
        }
    },

    // 3. ONION Rotation
    "onion-red": {
        currentCrop: "Onion",
        soilType: "Red Soil",
        region: "Telangana",
        year1: {
            crop: "Onion",
            season: "Rabi (Oct-Feb)",
            yield: "10000 kg",
            water: "2500k L",
            carbon: "300 kg CO2e",
            nitrogen: -40,
            pests: "Thrips",
            cost: 3500
        },
        year2: {
            crop: "Pigeon Pea",
            season: "Kharif (Jun-Dec)",
            yield: "800 kg",
            water: "1200k L",
            carbon: "100 kg CO2e",
            nitrogen: 55,
            pests: "Pod Borer",
            cost: 1000,
            benefit: "Deep roots break hardpan, fixes N"
        },
        year3: {
            crop: "Cotton",
            season: "Kharif (Jun-Oct)",
            yield: "2000 kg",
            water: "3000k L",
            carbon: "350 kg CO2e",
            nitrogen: -15,
            pests: "Bollworm",
            cost: 2500, // Reduced from 3000
            benefit: "Uses fixed N from Pigeon Pea"
        },
        impact: {
            totalWater_rotation: "6700k L",
            totalCarbon_rotation: "750 kg",
            totalCost_rotation: "7000",
            totalYield_rotation: "High Value",

            totalWater_monoculture: "7500k L", // 3x Onion
            totalCarbon_monoculture: "900 kg",
            totalCost_monoculture: "10500",
            totalYield_monoculture: "30000 kg",

            waterSaved: "800k L",
            carbonReduced: "150 kg",
            costSaved: "3500",
            yieldChange: "High Market Value"
        },
        whyItWorks: {
            soilBenefit: "Pigeon Pea roots penetrate deep, breaking soil hardpan",
            pestControl: "Rotation disrupts Thrips lifecycle",
            diseaseControl: "Reduces incidence of basal rot",
            economicBenefit: "Pigeon Pea is low input, high protein profit"
        }
    },

    // 4. WHEAT Rotation
    "wheat-red": {
        currentCrop: "Wheat",
        soilType: "Red Soil",
        region: "Telangana",
        year1: {
            crop: "Wheat",
            season: "Rabi (Oct-Mar)",
            yield: "1800 kg",
            water: "2000k L",
            carbon: "250 kg CO2e",
            nitrogen: -25,
            pests: "Aphids",
            cost: 2500
        },
        year2: {
            crop: "Chickpea",
            season: "Rabi (Oct-Feb)",
            yield: "1500 kg",
            water: "1000k L",
            carbon: "100 kg CO2e",
            nitrogen: 40,
            pests: "Low",
            cost: 1000,
            benefit: "Fixes N (+40 kg)"
        },
        year3: {
            crop: "Cotton",
            season: "Kharif (Jun-Oct)",
            yield: "2200 kg",
            water: "3000k L",
            carbon: "350 kg CO2e",
            nitrogen: -15,
            pests: "Bollworm",
            cost: 2700,
            benefit: "Uses fixed N"
        },
        impact: {
            totalWater_rotation: "6000k L",
            totalCarbon_rotation: "700 kg",
            totalCost_rotation: "6200",
            totalYield_rotation: "Mixed",

            totalWater_monoculture: "8000k L",
            totalCarbon_monoculture: "900 kg",
            totalCost_monoculture: "9000",
            totalYield_monoculture: "5400 kg",

            waterSaved: "2000k L",
            carbonReduced: "200 kg",
            costSaved: "2800",
            yieldChange: "High Cash Crop (Cotton)"
        },
        whyItWorks: {
            soilBenefit: "Chickpea improves soil structure and N-levels",
            pestControl: "Breaks Aphid persistence",
            diseaseControl: "Reduces rust spore load",
            economicBenefit: "Legume year has very low input cost"
        }
    },

    // 5. SUGARCANE Rotation
    "sugarcane-red": {
        currentCrop: "Sugarcane",
        soilType: "Red Soil",
        region: "Telangana",
        year1: {
            crop: "Sugarcane",
            season: "Annual",
            yield: "40000 kg",
            water: "8000k L",
            carbon: "500 kg CO2e",
            nitrogen: -50,
            pests: "Shoot borer",
            cost: 8000
        },
        year2: {
            crop: "Groundnut",
            season: "Kharif",
            yield: "1500 kg",
            water: "1500k L",
            carbon: "200 kg CO2e",
            nitrogen: 40,
            pests: "Leaf miner",
            cost: 2000,
            benefit: "Fixes N, short duration"
        },
        year3: {
            crop: "Wheat",
            season: "Rabi",
            yield: "2000 kg",
            water: "2000k L",
            carbon: "250 kg CO2e",
            nitrogen: -20,
            pests: "Low",
            cost: 2500,
            benefit: "Uses residual fertility"
        },
        impact: {
            totalWater_rotation: "11500k L",
            totalCarbon_rotation: "950 kg",
            totalCost_rotation: "12500",
            totalYield_rotation: "High Biomass",

            totalWater_monoculture: "24000k L", // 3x Cane
            totalCarbon_monoculture: "1500 kg",
            totalCost_monoculture: "24000",
            totalYield_monoculture: "120000 kg",

            waterSaved: "12500k L",
            carbonReduced: "550 kg",
            costSaved: "11500",
            yieldChange: "Diversified"
        },
        whyItWorks: {
            soilBenefit: "Legume intercrop/rotation restores soil health after heavy feeder Cane",
            pestControl: "Breaks accumulation of cane-specific borers",
            diseaseControl: "Reduces red rot risk",
            economicBenefit: "Huge water and input savings compared to ratoon cane"
        }
    }
};

export function getRotationPlan(crop: string, _soil: string): RotationPlan | null {
    if (!crop) return null;

    // Normalize keys to simpler lowercase format
    const normalizedCrop = crop.toLowerCase();

    // Check strict key "crop-soil" (assuming red soil default for hackathon if not specified)
    // Most users will match "crop-red" because we keyed the DB that way
    const specificKey = `${normalizedCrop}-red`;

    if (ROTATION_DATABASE[specificKey]) return ROTATION_DATABASE[specificKey];

    // Fallback: Check if any key starts with the crop name
    const partialKey = Object.keys(ROTATION_DATABASE).find(k => k.startsWith(normalizedCrop));
    if (partialKey) return ROTATION_DATABASE[partialKey];

    // Default Fallback
    return ROTATION_DATABASE["cotton-red"];
}
