import StatCard from "../Components/dashboard/StatCard"
import WeatherCard from "../Components/Weather/WeatherCard"
import { useWeatherContext } from "../Context/WeatherContext"

export default function Dashboard() {

  const {weather,getWeatherByName,getCities}=useWeatherContext();
  
  return (
    <div className="grow bg-white flex flex-row gap-4 flex-wrap  p-10">
      <div className=" grow flex flex-col gap-2 p-5 min-w-100">
        <div>
          <h2 className="text-2xl font-bold">Indicateurs de l'inventaire</h2>
          <small className="opacity-90">Suivi en temps réel des stocks et de la valorisation</small>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] auto-rows-[minmax(120px,100px)] gap-2 ">
          <StatCard />
          <StatCard />
          <StatCard />
          <StatCard />
        </div>

      </div>
      <div>
        <WeatherCard weather={weather} getWeatherByName={getWeatherByName} getCities={getCities}/>
      </div>
    </div>
  )
}
