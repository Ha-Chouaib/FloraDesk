
export interface Weather {
    latitude: number;
    longitude: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;

    current: CurrentWeather;
    current_units: CurrentWeatherUnits;
}

export interface CurrentWeather {
    time: string;
    interval: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
}

export interface CurrentWeatherUnits {
    time: string;
    interval: string;
    temperature_2m: string;
    relative_humidity_2m: string;
    wind_speed_10m: string;
    apparent_temperature: string;
    is_day: string;
    precipitation: string;
}
