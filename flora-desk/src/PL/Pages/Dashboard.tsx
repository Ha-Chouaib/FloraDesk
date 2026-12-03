import StatCard from "../Components/dashboard/StatCard"
import WeatherCard from "../Components/Weather/WeatherCard"
import { useWeatherContext } from "../Context/WeatherContext"
import { usePlantContext } from "../Context/PlantsContext";
import {  useEffect, useState } from "react";
import type { DashboardKpiObject } from "../../Types/Plants.types";

export default function Dashboard() {

  const {weather,getWeatherByName,getCities}=useWeatherContext();
  const {getDashoardKPIs}= usePlantContext();
  const [KPIsFullObj ,setKPIsFullObj]= useState<DashboardKpiObject|null>(null);
  

useEffect(() => {
  const fetchKpis = async () => {
    
    const data = await getDashoardKPIs();
    
    setKPIsFullObj({
      totalplantReferences: {
        label: "Plant References",
        value: String(data?.totalplantReferences).padStart(2, "0")?? "--",
        iconKey: "plants",
        cardStyle:
          "border-emerald-900/15 bg-gradient-to-br from-emerald-950/15 via-white/85 to-emerald-50/70 shadow-emerald-950/10",
        iconWrapperStyle:
          "from-emerald-600 to-teal-700 text-white shadow-emerald-900/20",
        labelStyle: "text-emerald-950/60",
        valueStyle: "text-emerald-950",
      },
      totalUnitsOnStock: {
        label: "Total Units on Stock",
        value: data?.totalUnitsOnStock.toLocaleString()??"--",
        iconKey: "boxes",
        cardStyle:
          "border-sky-900/15 bg-gradient-to-br from-sky-950/15 via-white/85 to-sky-50/70 shadow-sky-950/10",
        iconWrapperStyle:
          "from-sky-600 to-blue-700 text-white shadow-sky-900/20",
        labelStyle: "text-sky-950/60",
        valueStyle: "text-sky-950",
      },
      inventoryValue: {
        label: "Inventory Value",
        value: `${data?.inventoryValue.toLocaleString()?? "--"} MAD`,
        iconKey: "value",
        cardStyle:
          "border-amber-900/15 bg-gradient-to-br from-amber-950/15 via-white/85 to-amber-50/70 shadow-amber-950/10",
        iconWrapperStyle:
          "from-amber-500 to-orange-600 text-white shadow-amber-900/20",
        labelStyle: "text-amber-950/60",
        valueStyle: "text-amber-950",
      },
      criticalStock: {
        label: "Critical Stock",
        value:`${ String(data?.criticalStock).padStart(2, "0") ?? "--"}`,
        iconKey: "alert",
        cardStyle:
          "border-rose-900/20 bg-gradient-to-br from-rose-950/15 via-white/85 to-rose-50/80 shadow-rose-950/10",
        iconWrapperStyle:
          "from-rose-600 to-red-700 text-white shadow-rose-900/20",
        labelStyle: "text-rose-950/70",
        valueStyle: "text-rose-700",
      },
    });
  };

  fetchKpis();
}, []);


  
  return (
    <div className="grow bg-white flex flex-row gap-4 flex-wrap  p-10">
      <div className=" grow flex flex-col gap-2 p-5 min-w-100">
        <div>
          <h2 className="text-2xl font-bold">Indicateurs de l'inventaire</h2>
          <small className="opacity-90">Suivi en temps réel des stocks et de la valorisation</small>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] auto-rows-[minmax(120px,100px)] gap-3 ">
          <StatCard StatData={KPIsFullObj?.totalplantReferences} />
          <StatCard StatData={KPIsFullObj?.totalUnitsOnStock} />
          <StatCard StatData={KPIsFullObj?.inventoryValue} />
          <StatCard StatData={KPIsFullObj?.criticalStock} />
        </div>

      </div>
      <div className="w-full">
        <WeatherCard weather={weather} getWeatherByName={getWeatherByName} getCities={getCities}/>
      </div>
    </div>
  )
}
