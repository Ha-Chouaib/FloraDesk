import axios from "axios";
import type { Weather } from "../../Types/weather.types";

const BASE_URL = "https://api.open-meteo.com/v1/forecast";


export const WeatherApi = {
    async getData(latitude:number,longitude:number) : Promise<Weather>
    {
        
        const params = {
            params: {
            latitude,
            longitude,
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "wind_speed_10m",
                "apparent_temperature",
                "is_day",
                "precipitation"
            ].join(","),
            timezone: "auto",
            temperature_unit: "celsius",
            wind_speed_unit: "kmh"
        }
        }
       const {data} = await axios.get<Weather>(BASE_URL,params);
       return data;
    }
}