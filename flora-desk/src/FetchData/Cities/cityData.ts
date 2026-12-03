import { cities } from "./ma";
import type { City } from "../../Types/City.types";

export const CityData={
    getAll():City[]
    {
            return cities;
    },
    getById(id:number):City | undefined
    {
        return cities.find(c => c.id === id);
        
    },
    getByName(name:string):City | undefined
    {
        return cities.find(c => c.city === name);
    }
  

}