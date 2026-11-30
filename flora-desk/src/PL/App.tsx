import { useEffect } from 'react'
import '../App.css'

import { PlantsAPIs } from '../FetchData/Plants/plantData'

function App() {

  useEffect(()=>{
    console.log(PlantsAPIs.FilterData({ name:"P",
        category:"Aromatique",
        watering:null}))
  },[])
  return (
    <>
      
    </>
  )
}

export default App
