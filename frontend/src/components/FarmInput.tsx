import React from 'react';
import { useFarmStore } from '../store/useFarmStore';
import { useTranslation } from '../lib/translations';
import { Settings, Droplets, Sprout, MapPin } from 'lucide-react';

export const FarmInput: React.FC = () => {
    const { context, updateDeepContext, runPrediction } = useFarmStore();
    const t = useTranslation();

    const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateDeepContext('location', { state: e.target.value });
        runPrediction();
    };

    const handleDistrictChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateDeepContext('location', { district: e.target.value });
    };

    const handleCropChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        updateDeepContext('crop', { name: e.target.value });
        runPrediction();
    };



    // Helper to toggle items in a list
    const toggleArrayItem = (section: 'inputs', field: 'fertilizers' | 'pesticides', value: string) => {
        const currentList = context[section][field] || [];
        const newList = currentList.includes(value)
            ? currentList.filter(i => i !== value)
            : [...currentList, value];
        updateDeepContext(section, { [field]: newList });
        runPrediction();
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 h-full overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5" /> {t.configTitle}
            </h2>

            <div className="space-y-6">
                {/* Location */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        <MapPin className="w-4 h-4 inline mr-1" /> Location
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        <select
                            className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-green-500 outline-none transition-all"
                            value={context.location.state}
                            onChange={handleStateChange}
                        >
                            <option value="Telangana">Telangana</option>
                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Punjab">Punjab</option>
                            <option value="Haryana">Haryana</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="Madhya Pradesh">Madhya Pradesh</option>
                            <option value="Gujarat">Gujarat</option>
                        </select>
                        <input
                            type="text"
                            placeholder="District"
                            className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-green-500 outline-none transition-all"
                            value={context.location.district || ''}
                            onChange={handleDistrictChange}
                        />
                    </div>
                </div>

                {/* Crop Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        <Sprout className="w-4 h-4 inline mr-1" /> {t.crop}
                    </label>
                    <select
                        className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-green-500 outline-none transition-all mb-3"
                        value={context.crop.name}
                        onChange={handleCropChange}
                    >
                        <option value="Cotton">Cotton</option>
                        <option value="Rice">Rice (Paddy)</option>
                        <option value="Wheat">Wheat</option>
                        <option value="Maize">Maize (Corn)</option>
                        <option value="Sugarcane">Sugarcane</option>
                        <option value="Soybean">Soybean</option>
                        <option value="Chilli">Chilli</option>
                        <option value="Turmeric">Turmeric</option>
                        <option value="Groundnut">Groundnut</option>
                        <option value="Tomato">Tomato</option>
                        <option value="Potato">Potato</option>
                        <option value="Onion">Onion</option>
                    </select>
                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border">
                        <span className="text-sm text-gray-500">Acreage</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min="0.1"
                                step="0.1"
                                className={`w-20 p-1 border rounded text-right transition-colors ${context.crop.acreage <= 0 ? 'border-red-500 bg-red-50 focus:ring-red-500' : 'border-gray-200 focus:ring-green-500'}`}
                                value={context.crop.acreage}
                                onChange={(e) => {
                                    const val = parseFloat(e.target.value);
                                    updateDeepContext('crop', { acreage: val });
                                    if (val > 0) runPrediction();
                                }}
                            />
                            <span className="text-sm text-gray-400">Acres</span>
                        </div>
                    </div>
                    {context.crop.acreage <= 0 && (
                        <p className="text-xs text-red-500 mt-1 text-right animate-pulse">Acreage must be greater than 0</p>
                    )}
                </div>

                {/* Soil & Irrigation */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Soil Type</label>
                        <select
                            className="w-full p-2 border rounded-lg bg-slate-50 text-sm"
                            value={context.soil.type}
                            onChange={(e) => { updateDeepContext('soil', { type: e.target.value }); runPrediction(); }}
                        >
                            <option value="red">Red Soil</option>
                            <option value="black">Black Soil</option>
                            <option value="alluvial">Alluvial</option>
                            <option value="clay">Clay</option>
                            <option value="sandy">Sandy</option>
                            <option value="loamy">Loamy</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2">Irrigation</label>
                        <select
                            className="w-full p-2 border rounded-lg bg-slate-50 text-sm"
                            value={context.irrigation.method}
                            onChange={(e) => { updateDeepContext('irrigation', { method: e.target.value }); runPrediction(); }}
                        >
                            <option value="flood">Flood</option>
                            <option value="drip">Drip</option>
                            <option value="sprinkler">Sprinkler</option>
                            <option value="canal">Canal</option>
                            <option value="rainfed">Rainfed</option>
                        </select>
                    </div>
                </div>

                {/* Fertilizers & Chemicals */}
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        <Droplets className="w-4 h-4 inline mr-1" /> Inputs Used
                    </label>
                    <div className="space-y-3">
                        <div className="p-3 border rounded-lg bg-slate-50">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">Fertilizers</h4>
                            <div className="flex flex-col gap-2">
                                <div className="flex flex-wrap gap-2">
                                    {['Urea', 'DAP', 'NPK', 'Potash', 'Organic Manure'].map(f => (
                                        <button
                                            key={f}
                                            onClick={() => toggleArrayItem('inputs', 'fertilizers', f)}
                                            className={`px-3 py-1 rounded-full text-xs transition-colors ${context.inputs.fertilizers.includes(f)
                                                ? 'bg-green-100 text-green-700 border border-green-200 font-semibold'
                                                : 'bg-white border text-gray-600 hover:bg-gray-100'
                                                }`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                                {/* Dosage Inputs */}
                                {context.inputs.fertilizers.length > 0 && (
                                    <div className="mt-2 grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded border border-gray-100">
                                        {context.inputs.fertilizers.map(f => (
                                            <div key={f} className="flex items-center justify-between text-xs">
                                                <span className="text-gray-600 font-medium">{f}</span>
                                                <div className="flex items-center gap-1">
                                                    <input
                                                        type="number"
                                                        className="w-12 p-1 border rounded text-right focus:ring-1 focus:ring-green-500 outline-none"
                                                        value={context.inputs.fertilizerDosages?.[f] || 0}
                                                        onChange={(e) => {
                                                            const val = Math.max(0, parseFloat(e.target.value) || 0);
                                                            const newDosages = { ...context.inputs.fertilizerDosages, [f]: val };
                                                            updateDeepContext('inputs', { fertilizerDosages: newDosages });
                                                            // Debounce prediction or let user trigger? Better to trigger on blur or standard
                                                            runPrediction();
                                                        }}
                                                    />
                                                    <span className="text-gray-400 text-[10px]">kg/ac</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="p-3 border rounded-lg bg-slate-50">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">Pesticides / Chemicals</h4>
                            <div className="flex flex-wrap gap-2">
                                {['Endosulfan', 'Monocrotophos', 'Glyphosate', 'Neem Oil', 'Chlorpyrifos'].map(p => (
                                    <button
                                        key={p}
                                        onClick={() => toggleArrayItem('inputs', 'pesticides', p)}
                                        className={`px-3 py-1 rounded-full text-xs transition-colors ${context.inputs.pesticides.includes(p)
                                            ? 'bg-red-100 text-red-700 border border-red-200 font-semibold'
                                            : 'bg-white border text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-4 border-t text-xs text-center text-gray-400">
                AI analyzes all inputs for yield & carbon footprint optimization.
            </div>
        </div>
    );
};
