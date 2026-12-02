import Dashboard from "./PL/Pages/Dashboard"
import PlantsPage from "./PL/Pages/PlantsPage"
import Sidebar from "./PL/Components/Sidebar"

import {BrowserRouter,Routes,Route} from 'react-router'
import './index.css'
import { useEffect } from "react"
import { WeatherService } from "./BL/Weather.service"

function App() {

  useEffect(()=>{
    console.log(WeatherService.getCityWeatherById(9));
  },[])

  return (
    <div className="bg-black w-screen h-screen flex flex-col">
      <BrowserRouter>
      <Sidebar/>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/Plants" element={<PlantsPage/>}/>
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
