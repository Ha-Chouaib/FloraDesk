import { useEffect } from 'react'
import '../App.css'

import { PlantsAPIs } from '../FetchData/Plants/plantData'

function App() {

  useEffect(()=>{
    console.log(PlantsAPIs.getPlantsKpis())
  },[])
  return (
    <>
      
    </>
  )
}

export default App
