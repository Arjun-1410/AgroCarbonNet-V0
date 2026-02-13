import React, { useEffect, useState } from 'react';
import { fetchWeather, WeatherData } from '../lib/weather';
import { useFarmStore } from '../store/useFarmStore';
import { CloudRain, Sun, Cloud, Wind, CloudLightning } from 'lucide-react';

export const WeatherCard: React.FC = () => {
    const { context, setWeather } = useFarmStore();
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Mock Fallback if API fails
        const mockWeather: WeatherData = {
            temperature: 32,
            condition: 'sunny',
            rainChance: 10,
            humidity: 45,
            windSpeed: 12
        };

        fetchWeather(context.location.state || "India")
            .then(res => {
                setData(res);
                setWeather(res);
                setLoading(false);
            })
            .catch(() => {
                console.warn("Weather API failed, using mock.");
                setData(mockWeather);
                setWeather(mockWeather);
                setLoading(false);
            });
    }, [context.location.state, setWeather]);

    if (loading || !data) return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-48 animate-pulse">
            <span className="text-gray-400">Loading Weather...</span>
        </div>
    );

    const getIcon = () => {
        switch (data.condition) {
            case 'rainy': return <CloudRain className="w-10 h-10 text-blue-500" />;
            case 'storm': return <CloudLightning className="w-10 h-10 text-purple-600" />;
            case 'cloudy': return <Cloud className="w-10 h-10 text-gray-500" />;
            default: return <Sun className="w-10 h-10 text-orange-500" />;
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none">
                {getIcon()}
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">
                        Live Weather ({context.location.state})
                    </h3>
                    <div className="flex items-center gap-3">
                        {getIcon()}
                        <div>
                            <div className="text-4xl font-bold text-gray-800">{data.temperature}°C</div>
                            <div className="text-sm text-gray-500 capitalize">{data.condition}</div>
                        </div>
                    </div>
                </div>

                <div className="text-right space-y-2 mt-1">
                    <div className="flex items-center justify-end gap-2 text-sm text-gray-600">
                        <Wind className="w-4 h-4 text-gray-400" />
                        {data.windSpeed} km/h
                    </div>
                    <div className="flex items-center justify-end gap-2 text-sm text-gray-600">
                        <CloudRain className="w-4 h-4 text-gray-400" />
                        {data.rainChance}% Rain Risk
                    </div>
                </div>
            </div>
        </div>
    );
};
