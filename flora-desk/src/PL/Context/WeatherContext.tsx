import {createContext,useContext,type ReactNode} from 'react'
import { useWeather } from '../CustomHooks/useWeather'

type WeatherContextType = ReturnType<typeof useWeather>;
export const WeatherContex = createContext<WeatherContextType | null>(null) 

export function WeatherProvider({children}:{children:ReactNode})
{
    const WeatherData = useWeather();

    return(
        <WeatherContex.Provider value={WeatherData}>
            {children}
        </WeatherContex.Provider>
    )
}


export function useWeatherContext() {
  const context = useContext(WeatherContex);
  if (!context) {
    throw new Error("usePlantContext must be used within a PlantProvider");
  }
  return context;
}