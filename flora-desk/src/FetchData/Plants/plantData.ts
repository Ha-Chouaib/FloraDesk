import axios from "axios";
import type{ Plant } from "../../Types/Plants.types";
import type  { AddEditPlantDto, PlantKPI } from "../../Types/Plants.types";

const api = axios.create({
    baseURL:"http://localhost:3001",
    headers:{
        "Content-Type":"application/json"
    }
});
const basePath = "/plants/";

export const PlantsAPIs = {

    async getAll():Promise<Plant[]>
    {
        const res =  await api.get<Plant[]>(basePath);

        return res.data;
    },
    async getById(id:string):Promise<Plant>
    {
        const {data} = await api.get<Plant>(basePath+id);
        return data;
       
    },
    async update(id:string ,Plant:AddEditPlantDto):Promise<boolean>
    {
        const res = await api.put(basePath+id,Plant);
            return res.status === 200 || res.status === 204;

    },
    async addNew(plant:AddEditPlantDto):Promise<Plant>
    {
        const {data} = await api.post(basePath,plant);
        return data;
        
    },
    async delete(id:string):Promise<boolean>
    {
        const res = await api.delete(basePath + id);
        return res.status === 200 || res.status === 204;
    },
    async FilterData(Params:any):Promise<Plant[]|null >
    {
        const {data} = await api.get(basePath,{params:Params});

        return data;
    },
    async ExistsById(id:string):Promise<boolean>
    {
        try{
            await this.getById(id);
            return true;
        }catch(error)
        {
            if (axios.isAxiosError(error) && error.response?.status === 404)
                return false;

            throw error;
                
        }
    },
    async getPlantsKpis():Promise<PlantKPI>
    {
        const {data} = await api.get<PlantKPI>("http://localhost:3002/api/dashboard/kpis");

        return data;
    }
}