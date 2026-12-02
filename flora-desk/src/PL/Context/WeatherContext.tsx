import {createContext,type ReactNode} from 'react'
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