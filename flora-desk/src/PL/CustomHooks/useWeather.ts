import { useState , useCallback } from "react";
import type { Weather } from "../../Types/weather.types";
import { WeatherService } from "../../BL/Weather.service";
import { CityData } from "../../FetchData/Cities/cityData";

export function useWeather()
{
    const [weather,setWeather] = useState<Weather>();
    const [isLoading, setIsLoading]= useState<boolean>(false);
    const [error, setError]= useState<string | null>(null);

    const getWeatherById = useCallback(async (id:number)=>{
        try
        {
            setError(null);
             const targetWeather = await WeatherService.getCityWeatherById(id);
             setWeather(targetWeather);
        }catch(err:unknown)
        {
            const errorMsg:string = err instanceof Error ? err.message : "could load weather info";

            setError(errorMsg);

        }finally
        {
            setIsLoading(false);
        }
       

    },[]);
     const getWeatherByName = useCallback(async (name:string)=>{
        try
        {
            setError(null);
             const targetWeather = await WeatherService.getCityWeatherByName(name);
             setWeather(targetWeather);
        }catch(err:unknown)
        {
            const errorMsg:string = err instanceof Error ? err.message : "could load weather info";

            setError(errorMsg);

        }finally
        {
            setIsLoading(false);
        }
       

    },[]);
    const getCities = useCallback(()=>{
        return CityData.getAll();
    },[])
    return{ weather, isLoading, error, getWeatherById, getWeatherByName,getCities}

}