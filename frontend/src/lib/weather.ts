export interface WeatherData {
    temperature: number;
    rainChance: number;
    condition: 'sunny' | 'rainy' | 'cloudy' | 'storm';
    windSpeed: number;
    humidity: number;
}

// Coordinates for regions
const REGIONS: Record<string, { lat: number; lng: number }> = {
    'Telangana': { lat: 17.3850, lng: 78.4867 },
    'Andhra': { lat: 15.9129, lng: 79.7400 },
    'Vidarbha': { lat: 21.1458, lng: 79.0882 }
};

export async function fetchWeather(region: string): Promise<WeatherData> {
    const coords = REGIONS[region] || REGIONS['Telangana'];

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&current=temperature_2m,rain,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto`;

        const response = await fetch(url);
        const data = await response.json();

        const current = data.current;

        // Map WMO codes to simple conditions
        let condition: WeatherData['condition'] = 'sunny';
        const code = current.weather_code;

        if (code >= 51 && code <= 67) condition = 'rainy';
        else if (code >= 95) condition = 'storm';
        else if (code >= 1 && code <= 3) condition = 'cloudy';

        return {
            temperature: current.temperature_2m,
            rainChance: current.rain > 0 ? 80 : 10, // Simplified prox
            condition,
            windSpeed: current.wind_speed_10m,
            humidity: current.relative_humidity_2m || 40
        };
    } catch (e) {
        console.error("Weather fetch failed", e);
        // Fallback data
        return {
            temperature: 32,
            rainChance: 20,
            condition: 'sunny',
            windSpeed: 12,
            humidity: 45
        };
    }
}
