import FilterCard from "../Components/Plants/FilterCard"
import PlantCard from "../Components/Plants/PlantCard"
import PaginationPanel from "../Components/Plants/PaginationPanel"

export default function PlantsPage() {
  return (
    <div className="grow bg-white/95 p-10  min-h-screen flex flex-col gap-10 ">

      <FilterCard/>
      <div className="flex flex-col gap-3 ">
        <PaginationPanel/>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
            <PlantCard/>
            <PlantCard/>
            <PlantCard/>
            <PlantCard/>
        </div>
  
      </div>

    </div>
  )
}
