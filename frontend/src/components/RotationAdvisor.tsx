import React from 'react';
import { useFarmStore } from '../store/useFarmStore';
import { RotationPlan } from '../types/Rotation';
import { Calendar, TrendingUp, Info } from 'lucide-react';


export const RotationAdvisor: React.FC = () => {
    const { context } = useFarmStore();

    const [plan, setPlan] = React.useState<RotationPlan | null>(null);

    React.useEffect(() => {
        if (context.crop.name && context.soil.type) {
            fetch(`http://localhost:3000/api/rotation?crop=${encodeURIComponent(context.crop.name)}&soil=${encodeURIComponent(context.soil.type)}`)
                .then(res => res.json())
                .then(data => setPlan(data))
                .catch(err => console.error("Failed to fetch rotation plan:", err));
        }
    }, [context.crop.name, context.soil.type]);

    if (!plan) return null;

    return (
        <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-green-600" />
                3-Year Crop Rotation Plan
            </h3>

            {/* TIMELINE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {/* YEAR 1 */}
                <div className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-bl-lg">YEAR 1</div>
                    <h4 className="font-bold text-lg text-gray-800 mb-1">{plan.year1.crop}</h4>
                    <p className="text-sm text-gray-500 mb-3">{plan.year1.season}</p>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Yield</span>
                            <span className="font-semibold">{plan.year1.yield}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Nitrogen</span>
                            <span className={`font-semibold ${plan.year1.nitrogen < 0 ? 'text-red-500' : 'text-green-500'}`}>
                                {plan.year1.nitrogen > 0 ? '+' : ''}{plan.year1.nitrogen} kg
                            </span>
                        </div>
                    </div>
                </div>

                {/* YEAR 2 */}
                <div className="bg-green-50 p-4 rounded-xl border border-green-200 shadow-md relative overflow-hidden transform md:-translate-y-2">
                    <div className="absolute top-0 right-0 bg-green-200 text-green-800 text-xs font-bold px-3 py-1 rounded-bl-lg">YEAR 2</div>
                    <h4 className="font-bold text-lg text-green-900 mb-1">{plan.year2.crop}</h4>
                    <p className="text-sm text-green-700 mb-3">{plan.year2.season}</p>

                    <div className="space-y-2 text-sm text-green-800">
                        <div className="flex justify-between">
                            <span className="text-green-700">Benefits</span>
                            <span className="font-semibold text-right text-xs truncate w-24">{plan.year2.benefit}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-green-700">Nitrogen</span>
                            <span className="font-bold text-green-600">+{plan.year2.nitrogen} kg</span>
                        </div>
                    </div>
                </div>

                {/* YEAR 3 */}
                <div className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-bl-lg">YEAR 3</div>
                    <h4 className="font-bold text-lg text-gray-800 mb-1">{plan.year3.crop}</h4>
                    <p className="text-sm text-gray-500 mb-3">{plan.year3.season}</p>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Yield</span>
                            <span className="font-semibold">{plan.year3.yield}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Water</span>
                            <span className="font-semibold">{plan.year3.water}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* IMPACT SUMMARY */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <h4 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" /> Impact: Rotation vs Monoculture
                </h4>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Water Saved</p>
                        <p className="text-xl font-bold text-blue-600">{plan.impact.waterSaved}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Carbon Reduced</p>
                        <p className="text-xl font-bold text-green-600">{plan.impact.carbonReduced}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Cost Saved</p>
                        <p className="text-xl font-bold text-indigo-600">₹{plan.impact.costSaved}</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Yield Boost</p>
                        <p className="text-xl font-bold text-green-700">{plan.impact.yieldChange}</p>
                    </div>
                </div>

                {/* WHY IT WORKS */}
                <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="text-sm text-blue-900">
                        <strong>Why this works:</strong> {plan.whyItWorks.soilBenefit}. {plan.whyItWorks.pestControl}.
                    </div>
                </div>
            </div>
        </div>
    );
};
