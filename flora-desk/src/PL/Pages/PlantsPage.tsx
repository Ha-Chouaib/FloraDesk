import FilterCard from "../Components/Plants/FilterCard"
import PlantCard from "../Components/Plants/PlantCard"
import PaginationPanel from "../Components/Plants/PaginationPanel"
import { usePlantContext } from "../Context/PlantsContext"
import { useEffect, useState } from "react";
import type { PlantCategory, PlantSortOptions, WateringStatus } from "../../Types/Plants.types";

export default function PlantsPage() {
  const {plantsToDisplay, filterData, errorMsg } = usePlantContext();
  const [pageSise, setPageSize] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(plantsToDisplay.length);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [plantName, setPlantName] = useState<string | null>(null);
  const [plantCategory, setPlantCategory] = useState<PlantCategory | null>(null);
  const [WateringStatus, setPlantStatus] = useState<WateringStatus | null>(null);
  const [sortOptions, setSortOptions] = useState<PlantSortOptions | null>(null);
  const [criticalStockOnly, setCriticalStockOnly] = useState<boolean>(false);


  useEffect(() => {
    let cancelled = false;
    ( async () => {
      const res = await filterData(plantName, plantCategory , WateringStatus  , sortOptions ,criticalStockOnly, pageSise, currentPage);
      if (!cancelled) setTotalItems(res.totalItems); setTotalPages(res.totalPages);
    })()
  
    return () => { cancelled = true; };
  }, [pageSise, currentPage, plantName, plantCategory, WateringStatus, sortOptions,criticalStockOnly])
  return (
    <div className="grow bg-white/95 p-10  min-h-screen flex flex-col gap-10 ">

      <FilterCard setPlantName={setPlantName} setPlantCategory={setPlantCategory} setPlantStatus={setPlantStatus} setSortOptions={setSortOptions} filterByCritcalStock={setCriticalStockOnly} />
      <div className="flex flex-col gap-3 ">
        <PaginationPanel totalItems={totalItems} totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} setPageSize={setPageSize} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {plantsToDisplay.length > 0 ? plantsToDisplay?.map(plant => <PlantCard plant={plant} key={plant.id} />) :
            <div className="bg-red-500 text-black text-2xl rounded-full border border-red-800 flex justify-center items-center h-20 font-black"><p>{errorMsg || "No plants to display"}</p></div>}

        </div>

      </div>

    </div>
  )
}
