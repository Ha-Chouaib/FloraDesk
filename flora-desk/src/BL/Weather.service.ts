import { WeatherApi } from "../FetchData/Weather/weatherData";
import type { Weather } from "../Types/weather.types";
import { CityData } from "../FetchData/Cities/cityData";

export const  WeatherService = {

    async getCityWeatherById(id:number):Promise<Weather>
    {
        const city = CityData.getById(id);
        if(city === undefined) throw new Error("this city no exists in our db! please try a valid cridential");
        
        return await WeatherApi.getData(city.lat,city.long);
    },
    async getCityWeatherByName(name:string):Promise<Weather>
    {
        const city = CityData.getByName(name);
        if(city === undefined) throw new Error("this city no exists in our db! please try a valid cridential");

        return await WeatherApi.getData(city.lat,city.long);
    }
}