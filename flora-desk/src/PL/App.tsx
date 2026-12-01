import { useEffect } from 'react'
import '../App.css'

// import { PlantsAPIs } from '../FetchData/Plants/plantData'
import { WeatherApi } from '../FetchData/Weather/weatherData'

function App() {

  useEffect(()=>{
    console.log(WeatherApi.getData(30.42, -9.60))
  },[])
  return (
    <>
      
    </>
  )
}

export default App
