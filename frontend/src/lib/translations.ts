import { useFarmStore } from '../store/useFarmStore';

type Translations = {
    dashboardTitle: string;
    configTitle: string;
    advisorTitle: string;
    yieldLabel: string;
    scoreLabel: string;
    efficiency: string;
    region: string;
    soil: string;
    irrigation: string;
    crop: string;
    print: string;
    analysisImpact: string;
    aiDeepAnalysis: string;
    currentStatus: string;
    strategy: string;
    bePrepared: string;
    carbonFootprint: string;
    waterUsage: string;
    recommendedActions: string;
    projectedImpact: string;
    carbonCredits: string;
    revenuePotential: string;
    connectBuyers: string;
    dashboardSubtitle: string;
};

const translations: Record<string, Translations> = {
    en: {
        dashboardTitle: "AgroCarbonNet",
        configTitle: "Farm Configuration",
        advisorTitle: "AI Advisor: Next Steps",
        yieldLabel: "Yield Projection",
        scoreLabel: "Crop Health Score",
        efficiency: "Based on soil & water usage",
        region: "Region & Soil",
        soil: "Soil Type",
        irrigation: "Water Management",
        crop: "Crop Details",
        print: "Print Report",
        analysisImpact: "Analysis & Impact",
        aiDeepAnalysis: "AI Deep Analysis",
        currentStatus: "Current Status",
        strategy: "Strategy for Max Output",
        bePrepared: "Be Prepared For",
        carbonFootprint: "Carbon Footprint",
        waterUsage: "Water Usage",
        recommendedActions: "Recommended Actions",
        projectedImpact: "Projected Impact",
        carbonCredits: "Carbon Credits",
        revenuePotential: "Revenue Potential",
        connectBuyers: "Connect Carbon Buyers",
        dashboardSubtitle: "Yield Prediction & Carbon Optimization Platform"
    },
    te: {
        dashboardTitle: "అగ్రో కార్బన్ నెట్",
        configTitle: "పొలం అమరికలు",
        advisorTitle: "AI సలహాదారు: తదుపరి చర్యలు",
        yieldLabel: "దిగుబడి అంచనా",
        scoreLabel: "పంట ఆరోగ్య స్కోరు",
        efficiency: "నేల మరియు నీటి వినియోగం ఆధారంగా",
        region: "ప్రాంతం & నేల",
        soil: "నేల రకం",
        irrigation: "నీటి యాజమాన్యం",
        crop: "పంట వివరాలు",
        print: "నివేదికను ప్రింట్ చేయండి",
        analysisImpact: "విశ్లేషణ & ప్రభావం",
        aiDeepAnalysis: "AI లోతైన విశ్లేషణ",
        currentStatus: "ప్రస్తుత పరిస్థితి",
        strategy: "అధిక దిగుబడి కోసం వ్యూహం",
        bePrepared: "దీనికి సిద్ధంగా ఉండండి",
        carbonFootprint: "కర్బన ఉద్గారం",
        waterUsage: "నీటి వినియోగం",
        recommendedActions: "సిఫార్సు చేసిన చర్యలు",
        projectedImpact: "అంచనా వేసిన ప్రభావం",
        carbonCredits: "కార్బన్ క్రెడిట్స్",
        revenuePotential: "ఆదాయ వనరులు",
        connectBuyers: "కార్బన్ కొనుగోలుదారులను కలవండి",
        dashboardSubtitle: "దిగుబడి అంచనా & కార్బన్ ఆప్టిమైజేషన్ ప్లాట్‌ఫారమ్"
    },
    hi: {
        dashboardTitle: "एग्रो कार्बन नेट",
        configTitle: "खेत विन्यास",
        advisorTitle: "AI सलाहकार: अगले कदम",
        yieldLabel: "उपज अनुमान",
        scoreLabel: "फसल स्वास्थ्य अंक",
        efficiency: "मिट्टी और पानी के उपयोग पर आधारित",
        region: "क्षेत्र और मिट्टी",
        soil: "मिट्टी का प्रकार",
        irrigation: "जल प्रबंधन",
        crop: "फसल विवरण",
        print: "रिपोर्ट प्रिंट करें",
        analysisImpact: "विश्लेषण और प्रभाव",
        aiDeepAnalysis: "AI गहरा विश्लेषण",
        currentStatus: "वर्तमान स्थिति",
        strategy: "अधिकतम उपज की रणनीति",
        bePrepared: "इसके लिए तैयार रहें",
        carbonFootprint: "कार्बन पदचिह्न",
        waterUsage: "जल उपयोग",
        recommendedActions: "अनुशंसित कार्रवाई",
        projectedImpact: "अनुमानित प्रभाव",
        carbonCredits: "कार्बन क्रेडिट",
        revenuePotential: "राजस्व क्षमता",
        connectBuyers: "कार्बन खरीदारों से जुड़ें",
        dashboardSubtitle: "उपज भविष्यवाणी और कार्बन अनुकूलन मंच"
    }
};

export const useTranslation = () => {
    const { context } = useFarmStore();
    return translations[context.language] || translations['en'];
};
