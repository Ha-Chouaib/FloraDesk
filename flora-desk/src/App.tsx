import Dashboard from "./PL/Pages/Dashboard"
import PlantsPage from "./PL/Pages/PlantsPage"
import Nabar from "./PL/Components/Navbar"
import { PlantProvider } from "./PL/Context/PlantsContext"
import { WeatherProvider } from "./PL/Context/WeatherContext"

import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import { useEffect } from "react"

function App() {

  useEffect(() => {

  }, [])

  return (
    <div className="bg-black w-screen min-h-screen flex flex-col justify-between ">
      <BrowserRouter>
       
        <PlantProvider>
           <Nabar />
          <WeatherProvider>
            <Routes>

              <Route path="/" element={<Dashboard />} />
              <Route path="/Plants" element={<PlantsPage />} />

            </Routes>
          </WeatherProvider>
        </PlantProvider>
      </BrowserRouter>

    </div>
  )
}

export default App
