import React from 'react';
import { useFarmStore } from '../store/useFarmStore';
import { Lightbulb, ArrowRight, CloudRain, TrendingUp } from 'lucide-react';
import { useTranslation } from '../lib/translations';
import { RotationAdvisor } from './RotationAdvisor';

export const Advisor: React.FC = () => {
    const { prediction, weather, context } = useFarmStore();
    const t = useTranslation();
    const [showModal, setShowModal] = React.useState(false);
    const [showMethodology, setShowMethodology] = React.useState(false);

    return (
        <div className="space-y-6">
            {/* Sustainability Analysis */}
            {prediction && (
                <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 shadow-sm relative">
                    <button
                        onClick={() => setShowMethodology(true)}
                        className="absolute top-6 right-6 text-xs text-indigo-400 hover:text-indigo-600 underline"
                    >
                        How is this calculated?
                    </button>
                    <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-4">
                        <Lightbulb className="w-5 h-5 text-indigo-600" />
                        {t.analysisImpact}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-white p-4 rounded-lg border border-indigo-50 shadow-sm">
                            <span className="text-xs font-semibold text-gray-500 uppercase">Carbon Footprint</span>
                            <div className="flex items-end gap-2 mt-1">
                                <span className="text-2xl font-bold text-gray-800">{prediction.sustainability.carbonFootprint.value}</span>
                                <span className="text-sm text-gray-500 mb-1">kg CO2e/acre</span>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full inline-block mt-2 ${prediction.sustainability.carbonFootprint.rating === 'low' ? 'bg-green-100 text-green-700' :
                                prediction.sustainability.carbonFootprint.rating === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                {prediction.sustainability.carbonFootprint.rating.toUpperCase()}
                            </span>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-indigo-50 shadow-sm">
                            <span className="text-xs font-semibold text-gray-500 uppercase">Water Usage</span>
                            <div className="flex items-end gap-2 mt-1">
                                <span className="text-2xl font-bold text-gray-800">{prediction.sustainability.waterUsage.value.toLocaleString()}</span>
                                <span className="text-sm text-gray-500 mb-1">L/acre</span>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full inline-block mt-2 ${prediction.sustainability.waterUsage.rating === 'efficient' ? 'bg-green-100 text-green-700' :
                                prediction.sustainability.waterUsage.rating === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                {prediction.sustainability.waterUsage.rating.toUpperCase()}
                            </span>
                        </div>
                    </div>

                    {/* NEW: IMPACT & BUSINESS SECTION */}
                    <div className="bg-green-50 p-4 rounded-xl border border-green-100 mb-6 font-sans">
                        <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" /> {t.projectedImpact}
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-green-700 uppercase font-semibold">Water Saved</p>
                                <p className="text-xl font-bold text-green-900">
                                    {(prediction.impact?.waterSaved / 1000).toFixed(1)}k <span className="text-xs font-normal">Liters</span>
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-green-700 uppercase font-semibold">Yield Boost</p>
                                <p className="text-xl font-bold text-green-900">
                                    {prediction.impact?.yieldImprovement > 0 ? '+' : ''}{prediction.impact?.yieldImprovement}%
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-green-200">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-xs text-green-700 uppercase font-semibold">{t.carbonCredits} ({t.revenuePotential})</p>
                                    <p className="text-2xl font-bold text-green-900">₹{prediction.impact?.carbonCreditPotential}</p>
                                    <p className="text-[10px] text-gray-500 mt-1">
                                        (Baseline - Your CO2) × {prediction.impact?.carbonCreditPotential ? 'Acres × ₹2000' : '...'}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowModal(true)}
                                    className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-2 rounded-lg transition-colors shadow-sm">
                                    {t.connectBuyers}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-gray-700">Recommended Actions</h4>
                        {prediction.recommendations.map((rec, idx) => (
                            <div key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-indigo-50">
                                <div className="mt-1 bg-indigo-100 p-1 rounded-full text-indigo-600">
                                    <ArrowRight className="w-3 h-3" />
                                </div>
                                <p className="text-sm text-gray-600">{rec}</p>
                            </div>
                        ))}
                        {weather && weather.rainChance > 50 && (
                            <div className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg border border-blue-100">
                                <div className="mt-1 bg-blue-200 p-1 rounded-full text-blue-700">
                                    <CloudRain className="w-3 h-3" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-blue-900">Rain Predicted</p>
                                    <p className="text-xs text-blue-700">Skip today's irrigation to save water.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* SCENARIO COMPARISON */}
            {prediction && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4">Farm Sustainability Comparison</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                                <tr>
                                    <th className="px-2 md:px-4 py-3 rounded-l-lg">Metric</th>
                                    <th className="px-2 md:px-4 py-3">Conventional Baseline</th>
                                    <th className="px-2 md:px-4 py-3">Your Farm (Total for {context.crop.acreage} acres)</th>
                                    <th className="px-2 md:px-4 py-3 rounded-r-lg">Saved</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <tr>
                                    <td className="px-2 md:px-4 py-3 font-medium text-gray-800">Yield</td>
                                    <td className="px-2 md:px-4 py-3 text-gray-600">
                                        {Math.round(prediction.yield.predictedAmount / (1 + (prediction.impact?.yieldImprovement || 0) / 100))} kg
                                    </td>
                                    <td className="px-2 md:px-4 py-3 text-green-700 font-bold">
                                        {prediction.yield.predictedAmount} kg
                                    </td>
                                    <td className="px-4 py-3 text-green-600">+{prediction.impact?.yieldImprovement}%</td>
                                </tr>
                                <tr>
                                    <td className="px-2 md:px-4 py-3 font-medium text-gray-800">Water</td>
                                    <td className="px-2 md:px-4 py-3 text-gray-600">
                                        {/* Conventional = Current Total + Total Saved */}
                                        {((prediction.sustainability.waterUsage.value * context.crop.acreage + (prediction.impact?.waterSaved || 0)) / 1000).toFixed(1)}k L
                                    </td>
                                    <td className="px-2 md:px-4 py-3 text-green-700 font-bold">
                                        {/* Current Total */}
                                        {((prediction.sustainability.waterUsage.value * context.crop.acreage) / 1000).toFixed(1)}k L
                                    </td>
                                    <td className="px-2 md:px-4 py-3 text-green-600">
                                        {/* Saved is already Total */}
                                        +{(prediction.impact?.waterSaved / 1000).toFixed(1)}k L
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-2 md:px-4 py-3 font-medium text-gray-800">Carbon</td>
                                    <td className="px-2 md:px-4 py-3 text-gray-600">
                                        {/* Conventional = Carbon (Total Tonnes * 1000) / Acreage ?? No, simpler: */}
                                        {/* FarmLogic returns carbonCreditPotential = (SavedTons * 2000). So SavedTons = Credit / 2000. SavedKg = SavedTons * 1000 */}
                                        {/* Let's just use Current + Saved approach similar to Water to be safe */}
                                        {Math.round((prediction.sustainability.carbonFootprint.value * context.crop.acreage) + ((prediction.impact?.carbonCreditPotential || 0) / 2000 * 1000))} kg
                                    </td>
                                    <td className="px-2 md:px-4 py-3 text-green-700 font-bold">
                                        {Math.round(prediction.sustainability.carbonFootprint.value * context.crop.acreage)} kg
                                    </td>
                                    <td className="px-2 md:px-4 py-3 text-green-600">
                                        +{Math.round((prediction.impact?.carbonCreditPotential || 0) / 2000 * 1000)} kg
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* CROP ROTATION ADVISOR SECTION */}
            <RotationAdvisor />

            {/* CRITICAL RISKS DETECTED */}
            {prediction && prediction.risks && prediction.risks.length > 0 && (
                <div className="bg-red-50 p-6 rounded-xl border border-red-100 shadow-sm">
                    <h3 className="font-bold text-red-900 mb-4 flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        Critical Risks Detected
                    </h3>
                    <div className="space-y-3">
                        {prediction.risks.map((risk, idx) => (
                            <div key={idx} className="flex gap-3 bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                                <div>
                                    <p className="font-bold text-red-800 text-sm uppercase">{risk.category}</p>
                                    <p className="text-gray-700 font-medium">{risk.description}</p>
                                    <p className="text-xs text-red-600 mt-1">Severity: {risk.severity.toUpperCase()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* CARBON CONNECT MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-[1001] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Connecting to Marketplace...</h3>
                            <p className="text-gray-600 mb-6">Linking your farm profile with certified carbon credit buyers.</p>

                            <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-xl text-left border border-gray-100">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Registry</span>
                                    <span className="font-semibold text-gray-800">Gold Standard (Verra)</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Estimated Value</span>
                                    <span className="font-bold text-green-700">₹{prediction?.impact?.carbonCreditPotential} / season</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Status</span>
                                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">Verify Ready</span>
                                </div>
                            </div>

                            <button
                                onClick={() => { alert('Request sent to Nati Carbon Registry!'); setShowModal(false); }}
                                className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200"
                            >
                                Submit for Verification
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* METHODOLOGY MODAL */}
            {showMethodology && (
                <div className="fixed inset-0 bg-black/50 z-[1001] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative animate-in fade-in zoom-in duration-200 max-h-[80vh] overflow-y-auto">
                        <button
                            onClick={() => setShowMethodology(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <h2 className="text-xl font-bold text-gray-900 mb-4">Calculation Methodology</h2>
                        <div className="prose prose-sm text-gray-600 space-y-4">
                            <div>
                                <h3 className="font-bold text-gray-800">1. Carbon Footprint</h3>
                                <p>Calculated based on IPCC emission factors adapted for Indian agriculture.</p>
                                <ul className="list-disc ml-4 space-y-1">
                                    <li><strong>Urea:</strong> 1.5 kg CO2e/kg (N2O volatilization)</li>
                                    <li><strong>DAP:</strong> 1.2 kg CO2e/kg</li>
                                    <li><strong>Rice Methane:</strong> +500 kg CO2e/acre for flood irrigation</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800">2. Water Usage</h3>
                                <p>Based on standard crop water requirements (CWR) modified by irrigation efficiency.</p>
                                <ul className="list-disc ml-4 space-y-1">
                                    <li><strong>Flood:</strong> 20% wastage (Efficiency Factor 1.2x)</li>
                                    <li><strong>Drip:</strong> 40% saving (Efficiency Factor 0.6x)</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-800">3. Carbon Credits</h3>
                                <p>Potential revenue is estimated by comparing your current emissions against a "Conventional Baseline" (Heavy Tillage + Flood Irrigation + High Urea).</p>
                                <p className="font-mono bg-gray-100 p-2 rounded mt-2 text-xs">Credit Value = (Baseline - Current) * ₹2000/ton</p>
                            </div>

                            <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 text-xs">
                                <strong>Note:</strong> These models are for estimation purposes derived from research data suitable for the hackathon prototype.
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
