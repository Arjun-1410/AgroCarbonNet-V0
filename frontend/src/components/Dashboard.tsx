import React, { useEffect } from 'react';
import { useFarmStore } from '../store/useFarmStore';
import { useTranslation } from '../lib/translations';
import { Advisor } from './Advisor';
import { FarmInput } from './FarmInput';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle, TrendingUp, Printer } from 'lucide-react';
import { WeatherCard } from './WeatherCard';

export const Dashboard: React.FC = () => {
    const { prediction, runPrediction } = useFarmStore();
    const t = useTranslation();

    useEffect(() => {
        runPrediction();
    }, []);

    if (!prediction) return <div>Loading Engine...</div>;

    const scoreColor = prediction.sustainability.score > 75 ? '#2F855A' : prediction.sustainability.score > 50 ? '#ECC94B' : '#C53030';
    const data = [
        { name: 'Score', value: prediction.sustainability.score },
        { name: 'Gap', value: 100 - prediction.sustainability.score }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto p-4 md:p-8">

            {/* HEADER */}
            <div className="md:col-span-12 mb-4 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{t.dashboardTitle}</h1>
                    <p className="text-gray-500">{t.dashboardSubtitle}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                    <button
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg no-print transition-colors"
                    >
                        <Printer className="w-4 h-4" /> {t.print}
                    </button>

                    <div className="text-right block">
                        <div className="text-sm text-gray-500">{t.yieldLabel}</div>
                        <div className="text-3xl font-bold text-farm-green">{prediction.yield.predictedAmount} kg</div>
                    </div>
                </div>
            </div>

            {/* LEFT COLUMN: CONTROLS */}
            <div className="md:col-span-4 lg:col-span-3">
                <FarmInput />
            </div>

            {/* RIGHT COLUMN: VISUALIZATIONS */}
            <div className="md:col-span-8 lg:col-span-9 space-y-6">

                {/* TOP CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                        <WeatherCard />
                    </div>

                    {/* SUSTAINABILITY CARD */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">{t.scoreLabel}</h3>
                            <div className="text-4xl font-bold mt-1" style={{ color: scoreColor }}>
                                {prediction.sustainability.score}/100
                            </div>
                            <p className="text-xs text-gray-400 mt-2">{t.efficiency}</p>
                        </div>
                        <div className="h-24 w-24">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={30}
                                        outerRadius={40}
                                        startAngle={90}
                                        endAngle={-270}
                                        dataKey="value"
                                    >
                                        <Cell fill={scoreColor} />
                                        <Cell fill="#EDF2F7" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* YIELD CARD */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" /> {t.yieldLabel}
                        </h3>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-4xl font-bold text-gray-800">{prediction.yield.predictedAmount}</span>
                            <span className="text-gray-500">kg</span>
                        </div>
                        <div className="mt-3 text-sm">
                            {prediction.yield.comparisonToAverage > 0 ? (
                                <span className="text-green-600 font-medium">+{prediction.yield.comparisonToAverage}% above average</span>
                            ) : (
                                <span className="text-red-500 font-medium">{prediction.yield.comparisonToAverage}% below average</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* INSIGHTS & RISKS */}
                <div className="grid grid-cols-1 gap-6">

                    {/* Advisor - Analysis & Impact */}
                    <Advisor />

                    {/* EXPLANATION */}
                    {/* EXPLANATION - UPDATED DETAILED INSIGHT */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-xl space-y-4">
                        <div className="flex gap-2 items-center">
                            <div className="bg-blue-100 p-1.5 rounded-full text-blue-600">
                                <CheckCircle className="w-5 h-5" />
                            </div>
                            <h4 className="font-bold text-blue-900">AI Deep Analysis</h4>
                        </div>

                        <div className="grid grid-cols-1 gap-4 text-sm">
                            <div className="bg-white/60 p-3 rounded-lg border border-blue-50">
                                <span className="font-semibold text-gray-700 block mb-1">Current Status:</span>
                                <p className="text-gray-600 leading-relaxed">{prediction.detailedAnalysis?.observation}</p>
                            </div>

                            <div className="bg-green-50/60 p-3 rounded-lg border border-green-100">
                                <span className="font-semibold text-green-800 block mb-1 flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" /> Strategy for Max Output:
                                </span>
                                <p className="text-gray-700 leading-relaxed">{prediction.detailedAnalysis?.improvementStrategy}</p>
                            </div>

                            <div className="bg-yellow-50/60 p-3 rounded-lg border border-yellow-100">
                                <span className="font-semibold text-yellow-800 block mb-1 flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3" /> Be Prepared For:
                                </span>
                                <p className="text-gray-700 leading-relaxed">{prediction.detailedAnalysis?.futurePreparedness}</p>
                            </div>
                        </div>
                    </div>

                    {/* ADVISOR (Risks) */}
                    {prediction.risks.length > 0 && (
                        <div className="bg-red-50 border border-red-100 p-4 rounded-lg">
                            <h4 className="font-bold text-red-900 flex items-center gap-2 mb-2">
                                <AlertTriangle className="w-5 h-5" /> Critical Risks Detected
                            </h4>
                            <ul className="space-y-2">
                                {prediction.risks.map((risk, idx) => (
                                    <li key={idx} className="text-red-800 text-sm flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                        {risk.description}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
