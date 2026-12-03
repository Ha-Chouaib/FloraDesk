import { PlantsAPIs } from "../FetchData/Plants/plantData";
import type { Plant , AddEditPlantDto,PlantsSaerchParams, PlantKPI} from "../Types/Plants.types";

export const PlantService = {

    async getById(id:string):Promise<Plant>
    {
        return PlantsAPIs.getById(id);
    },
    async EditPlant(id:string,plant:AddEditPlantDto):Promise<Plant>
    {
        this.validatePlant(plant);

        if(await PlantsAPIs.ExistsById(id)) throw new Error(`No Plant exists with id <<${id}>>`);
        
       if( ! PlantsAPIs.update(id,plant) ) throw new Error(`The Update operation failed for unknown reason!`);
       const  EditedPlant:Plant ={...plant, id:id} 
       return EditedPlant;

    },
    async AddPlant(plant:AddEditPlantDto):Promise<Plant>
    {
        this.validatePlant(plant);

        const name = plant.name.trim();
        const exposition = plant.exposition.trim();
        const newPlant = {...plant,name:name,exposition:exposition};
        return PlantsAPIs.addNew(newPlant);
    },
    async FilterData(searchParams:PlantsSaerchParams):Promise<Plant[] | null>
    {
         const params:any ={}
         
        if(searchParams.name) params["name:contains"] = searchParams.name;
        if(searchParams.category) params.category = searchParams.category;
        if(searchParams.watering) params.watering = searchParams.watering;
        
        return PlantsAPIs.FilterData(params)

    },
    async delete(id:string) : Promise<boolean>
    {
        if(! await  PlantsAPIs.ExistsById(id)) throw new Error("Plant not found!")
       return PlantsAPIs.delete(id)
    }
    ,
    validatePlant(plant:AddEditPlantDto)
    {
        if(plant.price < 0) throw new Error("The Price shouldn't be less than zero! please enter a positive integer");
        if(plant.quantity < 0) throw new Error("The Quantity shouldn't be less than zero! please enter a positive integer");
        if(plant.name.length === 0 ) throw new Error("The name is required to complete this operation");
    },
    async getKPIs():Promise<PlantKPI>
    {
        return await PlantsAPIs.getPlantsKpis()
    }

}