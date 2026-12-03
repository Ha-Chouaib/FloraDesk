import Dashboard from "./PL/Pages/Dashboard"
import PlantsPage from "./PL/Pages/PlantsPage"
import Nabar from "./PL/Components/Navbar"
import { PlantProvider } from "./PL/Context/PlantsContext"

import {BrowserRouter,Routes,Route} from 'react-router'
import './index.css'
import { WeatherService } from "./BL/Weather.service"
import { useEffect } from "react"

function App() {

useEffect(()=>{
  console.log(WeatherService.getCityWeatherById(2))
},[])

  return (
    <div className="bg-black w-screen min-h-screen flex flex-col justify-between ">
      <BrowserRouter>
      <Nabar/>
      <PlantProvider>
        <Routes>
          
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/Plants" element={<PlantsPage/>}/>
        </Routes>
      </PlantProvider>
      </BrowserRouter>
      
    </div>
  )
}

export default App
