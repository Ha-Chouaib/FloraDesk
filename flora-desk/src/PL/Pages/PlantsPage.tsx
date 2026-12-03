import FilterCard from "../Components/Plants/FilterCard"
import PlantCard from "../Components/Plants/PlantCard"
import PaginationPanel from "../Components/Plants/PaginationPanel"
import { usePlantContext } from "../Context/PlantsContext"
import { useEffect } from "react";

export default function PlantsPage() {
    const {Plants,filterData} = usePlantContext();
    useEffect(()=>{
      filterData(null,null,null);
    },[])
  return (
    <div className="grow bg-white/95 p-10  min-h-screen flex flex-col gap-10 ">

      <FilterCard/>
      <div className="flex flex-col gap-3 ">
        <PaginationPanel/>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
            {Plants.map(plant => <PlantCard key={plant.id}/>)}
        </div>
  
      </div>

    </div>
  )
}
