import { FarmContext, PredictionResult } from '../types/FarmContext';

// Baselines (kg/acre)
const CROP_BASE_YIELD: Record<string, number> = {
    'Cotton': 1200,
    'Rice': 2400,
    'Wheat': 1800,
    'Maize': 2500,
    'Sugarcane': 30000,
    'Soybean': 1000,
    'Chilli': 1500,
    'Turmeric': 2000,
    'Groundnut': 800,
    'Tomato': 15000,
    'Potato': 12000,
    'Onion': 10000
};

// Base Water Need (Liters/acre/season) - Approx estimates
const CROP_WATER_NEED: Record<string, number> = {
    'Cotton': 2500000,
    'Rice': 5000000,
    'Wheat': 1500000,
    'Sugarcane': 8000000,
    'Maize': 2000000,
    'Soybean': 1800000,
    'Chilli': 2000000,
};

// Emission Factors (kg CO2e per unit)
const EMISSION_FACTORS = {
    fertilizer: {
        'Urea': 1.5, // High Nitrogen content (46%), converts to N2O
        'DAP': 1.2,  // Di-ammonium Phosphate (18% N, 46% P)
        'NPK': 1.1,  // Balanced ratio, moderate footprint
        'Potash': 0.5, // MOP/SOP has lower manufacturing footprint
        'Organic Manure': 0.1 // Minimal processing, benefits soil carbon
    },
    pesticide: 5.0,
    irrigation: {
        'flood': 100,
        'drip': 40,
        'sprinkler': 60,
        'canal': 20,
        'rainfed': 0
    },
    tillage: 50
};

const EXPERT_ADVICE = {
    'Rice': [
        "Use Leaf Color Charts (LCC) to optimize Nitrogen application. Saves ₹600/acre.",
        "Apply Zinc Sulphate (25kg/ha) during basal dose to prevent Khaira disease.",
        "For DAP: Apply full dose as basal. Do not top dress DAP."
    ],
    'Cotton': [
        "Install Pheromone Traps (5/acre) for Pink Bollworm monitoring. Cost: ₹250/acre.",
        "Split Nitrogen application: 20% basal, 40% flower initiation, 40% boll formation.",
        "Avoid excessive Urea to prevent vegetative overgrowth."
    ],
    'General': [
        "Soil Testing every 2 years reduces fertilizer cost by 20%.",
        "Mulching reduces water need by 30% and suppresses weeds."
    ]
};

export function calculatePredictions(ctx: FarmContext): PredictionResult {
    const cropName = ctx.crop.name;
    const baseYield = CROP_BASE_YIELD[cropName] || 1000;

    let yieldMod = 1.0;
    let sustainabilityScore = 100;
    let carbonEmissions = 300; // Base baseline

    const risks: PredictionResult['risks'] = [];
    const recommendations: string[] = [];
    const explanations: string[] = [];

    // --- YIELD LOGIC ---

    // 1. Soil Match
    if (ctx.soil.type === 'black') {
        if (['Cotton', 'Soybean', 'Chilli'].includes(cropName)) {
            yieldMod += 0.15;
            explanations.push(`Black soil is perfect for ${cropName}.`);
        }
    } else if (ctx.soil.type === 'red') {
        if (['Groundnut', 'Maize', 'Vegetables'].includes(cropName)) {
            yieldMod += 0.1;
        }
    } else if (ctx.soil.type === 'sandy') {
        yieldMod -= 0.1;
        recommendations.push("Add organic compost to improve water retention in sandy soil.");
    }

    // 2. Irrigation Impact
    if (ctx.irrigation.method === 'rainfed') {
        yieldMod -= 0.2; // Risk of drought
        risks.push({
            severity: 'high',
            category: 'water',
            description: 'Rainfed farming is high risk. Yield depends entirely on monsoon.'
        });
    } else if (ctx.irrigation.method === 'drip') {
        yieldMod += 0.2;
        sustainabilityScore += 10;
        explanations.push("Drip irrigation boosts yield by maintaining optimal moisture.");
    }

    // 3. Inputs Impact (Fertilizers)
    const fertilizerCount = ctx.inputs.fertilizers.length;
    if (fertilizerCount === 0) {
        yieldMod -= 0.3;
        risks.push({ severity: 'high', category: 'nutrient', description: 'No fertilizers used. Yield will be significantly low.' });
        recommendations.push("Apply NPK or Organic Manure to boost basic growth.");
    } else {
        // Balanced mix?
        const hasN = ctx.inputs.fertilizers.includes('Urea') || ctx.inputs.fertilizers.includes('NPK');
        const hasP = ctx.inputs.fertilizers.includes('DAP') || ctx.inputs.fertilizers.includes('NPK');
        if (hasN && hasP) {
            yieldMod += 0.15;
        } else {
            recommendations.push("Consider a balanced fertilizer mix (N and P) for better vegetative growth.");
        }

        // Carbon cost of fertilizers
        ctx.inputs.fertilizers.forEach(f => {
            const factor = EMISSION_FACTORS.fertilizer[f as keyof typeof EMISSION_FACTORS.fertilizer] || 1.0;
            const dosage = ctx.inputs.fertilizerDosages?.[f] || 50; // Default 50 if missing
            carbonEmissions += (dosage * factor);
            if (f === 'Organic Manure') sustainabilityScore += 5;
            else sustainabilityScore -= 2;
        });
    }

    // 4. Pesticides
    if (ctx.inputs.pesticides.length > 2) {
        sustainabilityScore -= 15;
        carbonEmissions += (ctx.inputs.pesticides.length * 20); // Manufacture & application
        risks.push({ severity: 'medium', category: 'market', description: 'High chemical residue risk suitable only for non-organic markets.' });
        recommendations.push("Rotate pesticides or use biological controls to reduce resistance and residue.");
    }

    // --- SUSTAINABILITY & WATER ---

    // Rice + Flood = High Methane
    if (cropName === 'Rice' && ctx.irrigation.method === 'flood') {
        carbonEmissions += 500; // Methane
        sustainabilityScore -= 20;
        recommendations.push("Use System of Rice Intensification (SRI) or Alternate Wetting & Drying to reduce methane.");
    }

    // Water Calculation
    const baseWater = CROP_WATER_NEED[cropName] || 2000000;
    let waterUsage = baseWater;
    if (ctx.irrigation.method === 'drip') waterUsage *= 0.6; // Save 40%
    if (ctx.irrigation.method === 'sprinkler') waterUsage *= 0.8;
    if (ctx.irrigation.method === 'flood') waterUsage *= 1.2; // Wasted

    // --- FINALIZATIONS ---
    const predictedYield = Math.round(baseYield * yieldMod * ctx.crop.acreage);

    // --- DETAILED ANALYSIS ---
    let observation = `You are cultivating ${cropName} in ${ctx.location.state} on ${ctx.soil.type} soil, using ${ctx.irrigation.method} irrigation. `;
    let improvementStrategy = "To get the best output: ";
    let futurePreparedness = "Be prepared for: ";

    // Observation Logic
    const negObs: string[] = [];
    if (ctx.soil.type === 'sandy' && !ctx.inputs.fertilizers.includes('Organic Manure')) negObs.push("Your sandy soil lacks organic matter.");
    if (ctx.irrigation.method === 'flood' && cropName !== 'Rice') negObs.push("Flood irrigation is wasting water for this crop.");
    if (ctx.inputs.pesticides.length > 2) negObs.push("High pesticide usage is increasing input costs and residue.");

    if (negObs.length > 0) observation += "However, we noticed: " + negObs.join(" ");
    else observation += "Your current inputs look generally balanced.";

    // Carbon Rating
    let carbonRating: 'low' | 'medium' | 'high' = 'medium';
    if (carbonEmissions < 300) carbonRating = 'low';
    if (carbonEmissions > 800) carbonRating = 'high';

    // Improvement Strategy Logic
    const strategies: string[] = [];
    if (yieldMod < 1.0) strategies.push("Improve your soil nutrient balance by adding NPK.");
    if (sustainabilityScore < 50) strategies.push(`Switch to Drip irrigation to save ${(waterUsage * 0.4 / 1000).toFixed(0)}k liters of water.`);
    if (carbonRating === 'high') strategies.push("Reduce Urea usage or switch to Ammonium Sulphate to lower emissions.");
    strategies.push("Monitor soil moisture daily.");

    // Add Expert Advice
    const advice = EXPERT_ADVICE[cropName as keyof typeof EXPERT_ADVICE] || EXPERT_ADVICE['General'];
    if (advice) {
        advice.forEach(a => strategies.push(a));
    }

    improvementStrategy += strategies.join(" ");

    // Preparedness Logic
    const preps: string[] = [];
    if (ctx.irrigation.method === 'rainfed') preps.push("Drought stress during dry spells.");
    if (ctx.inputs.pesticides.length < 1) preps.push("Potential pest outbreaks (Bollworm/Aphids).");
    preps.push("Market price fluctuations.");

    futurePreparedness += preps.join(" Also watch out for ");

    // Normalize Score
    const finalSustainabilityScore = Math.max(0, Math.min(100, sustainabilityScore));



    // Water Rating
    let waterRating: 'efficient' | 'moderate' | 'high' = 'moderate';
    if (waterUsage < 1500000) waterRating = 'efficient';
    if (waterUsage > 4000000) waterRating = 'high';

    const mainExplanation = explanations.length > 0 ? explanations[0] : `Yield predicted for ${cropName} based on current inputs.`;

    // Ensure we always have some recommendations
    if (recommendations.length === 0) {
        recommendations.push("Maintain soil moisture monitoring.");
        recommendations.push("Scout for pests weekly.");
    }

    // --- IMPACT & COMPARATIVE LOGIC ---
    // define conventional baseline (The "Old Way")
    const conventional = {
        irrigation: 'flood',
        fertilizer: 'Urea',
        tillage: 'standard',
        waterUsage: baseWater * 1.2, // Flood wastes water
        yieldMod: 0.8, // Lower efficiency
        carbon: 0
    };

    // Calculate Conventional Carbon
    conventional.carbon = 300; // Base
    // Conv Fertilizer (Heavy Urea: ~100kg/acre conv vs optimized)
    conventional.carbon += (100 * EMISSION_FACTORS.fertilizer['Urea']);
    // Conv Pesticide (High usage)
    conventional.carbon += (4 * 20);
    // Conv Irrigation (Flood Methane)
    if (cropName === 'Rice') conventional.carbon += 500;
    conventional.carbon += EMISSION_FACTORS.irrigation['flood'];

    // Calculate Difference (Total for the Farm)
    const totalAcres = ctx.crop.acreage;

    // Water Saved (Liters)
    const waterSavedPerAcre = Math.max(0, conventional.waterUsage - waterUsage);
    const totalWaterSaved = waterSavedPerAcre * totalAcres;

    // Yield Improvement (%)
    const yieldImprovement = Math.round(((yieldMod - conventional.yieldMod) / conventional.yieldMod) * 100);

    // Carbon Reduction (kg CO2e)
    const carbonReductionPerAcre = Math.max(0, conventional.carbon - carbonEmissions);
    const totalCarbonReduction = (carbonReductionPerAcre * totalAcres) / 1000; // in Tons

    // Carbon Credit Logic
    // Price = ₹2000 per ton (approx $24)
    // Formula: (Reduction Tons) * Price
    const carbonCreditPotential = Math.round(totalCarbonReduction * 2000);

    return {
        yield: {
            predictedAmount: predictedYield,
            unit: 'kg',
            confidenceScore: 0.85,
            comparisonToAverage: Math.max(0, yieldImprovement)
        },
        sustainability: {
            score: finalSustainabilityScore,
            carbonFootprint: {
                value: Math.round(carbonEmissions),
                rating: carbonRating
            },
            waterUsage: {
                value: Math.round(waterUsage),
                rating: waterRating
            }
        },
        risks,
        explanation: mainExplanation,
        detailedAnalysis: {
            observation,
            improvementStrategy,
            futurePreparedness
        },
        impact: {
            waterSaved: Math.round(totalWaterSaved),
            yieldImprovement: Math.max(0, yieldImprovement),
            carbonCreditPotential
        },
        recommendations: recommendations.slice(0, 4) // Top 4
    };
}
