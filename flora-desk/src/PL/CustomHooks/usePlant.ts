import { useCallback,  useState } from "react";
import { PlantService } from "../../BL/Plants.service";
import type { Plant, AddEditPlantDto,PlantCategory,WateringStatus,PlantsSaerchParams,PlantSortOptions, PlantKPI } from "../../Types/Plants.types";


export function usePlant()
{
    const [Plants,setPlants] = useState<Plant[]>([]);
    const [IsLoading, setIsLoading]= useState<boolean>(false);
    const [errorMsg , setError] = useState<string | null>(null);

    const  addNew = useCallback(
        async (plant:Plant) : Promise<Plant | null>=>{

            setError(null);
            try
            {
                const newPlant = await PlantService.AddPlant(plant);
                setPlants(plants => [...plants, newPlant]);

                return newPlant;

            }catch(err:unknown)
            {
                const msg = err instanceof Error ? err.message : "Failed to add new plant";
                setError(msg);
                return null;
            }
        }
    ,[]) ;

    const updatePlant = useCallback(
        async (id:string , plant:AddEditPlantDto):Promise<void> =>{

            setError(null);
            try
            {
               let updatedPlant = await PlantService.EditPlant(id,plant);
                
                setPlants((plants) => plants.map( (plt) => plt.id === id ? updatedPlant : plt) )
            }catch(err:unknown)
            {
                const msg = err instanceof Error ? err.message : "Failed to complate edit operation";
                setError(msg);
            }
        }
    ,[]) ;
    const findById = useCallback(
        async (id:string): Promise<Plant | null> =>{
            setError(null);
            try
            {
                let plant:Plant = await PlantService.getById(id);
                return plant;

            }catch(err:unknown)
            {
                const msg = err instanceof Error ? err.message : "couldn't found the target plant record";
                setError(msg);
                return null;
            }

        }
        ,[]) ;
    const deletePlant = useCallback(
        async (id:string)=>{
            try
            {
                setError(null);
               if(  await PlantService.delete(id))
               {
                   setPlants(prev => prev.filter(p => p.id !== id));
               }

            }catch(err:unknown)
            {
                const msg = err instanceof Error ? err.message : "Delete operation failed";
                setError(msg);   
            }
        } ,[]);
    const filterData = useCallback(
        async (searchTerm:string | null, category:PlantCategory|null, status:WateringStatus|null) : Promise<Plant[] | null>=> {
          
            try
            {   
                setIsLoading(true);
                setError(null);
                const searchParams:PlantsSaerchParams = {name:searchTerm,category:category,watering:status}
                const data = await PlantService.FilterData(searchParams);
                if(data) setPlants(data)
                return data;

            }catch(err)
            {
                 const msg = err instanceof Error ? err.message : "Couldn't load data!";
                setError(msg);  
                return null;
            }finally{
                setIsLoading(false)
            }
        }
        ,[]); 

    const sortPlants = useCallback((sortBy:PlantSortOptions)=>{
            switch(sortBy)
            {
                case "nameAsc":setPlants( Plants.sort((a,b) => a.name.localeCompare(b.name)));
                break;
                case "nameDesc":setPlants( Plants.sort((a,b) => b.name.localeCompare(a.name)));
                break;
                case "priceAsc":setPlants( Plants.sort((a,b)=> a.price - b.price));
                break;
                case "priceDesc":setPlants( Plants.sort((a,b)=> b.price - a.price));
                break;
                case "quantityDesc":setPlants( Plants.sort((a,b)=> a.quantity - b.quantity));
                break;
                case "qunatityAsc":setPlants( Plants.sort((a,b)=> b.quantity - a.quantity));
                break;
            }
            

    },[]);
    const filterByCriticalStock = useCallback(()=>{
        setPlants(prev => prev.filter(p => p.quantity <= 5));
    },[]);
    const getDashoardKPIs = useCallback(async():Promise<PlantKPI | null>=>{
        try
        {
            setIsLoading(true);
            setError(null);
              const stats:PlantKPI = await PlantService.getKPIs();  

         const { criticalStock, inventoryValue, totalUnitsOnStock, totalplantReferences } = stats;
         const kpis = {
            criticalStock, inventoryValue, totalUnitsOnStock, totalplantReferences
         }
        
         return kpis;
            
        }catch(err)
        {
            const msg = err instanceof Error ? err.message : "Couldn't load data!";
            setError(msg);  
            return null;
        }finally{ setIsLoading(false)}
       
    },[]);
  
  


    return {
        Plants,
        IsLoading,
        error: errorMsg,

        addNew,
        updatePlant,
        findById,
        deletePlant,
        filterData,
        sortPlants,
        filterByCriticalStock,
        getDashoardKPIs
    }
      

    
    

}