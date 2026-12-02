export type PlantCategory = "Aromatique"| "Plante d'intérieur"|"Arbre fruitier"|"Succulente";
export type WateringStatus = "Fréquent" | "Faible" | "Modéré";
export type PlantSortOptions = "nameAsc" | "nameDesc" | "priceAsc" | "priceDesc" | "qunatityAsc" | "quantityDesc";

export type AddEditPlantDto = Omit<Plant, 'id'>;
export type PlantsSaerchParams = {
    name:string | null;
    category:PlantCategory | null;
    watering:WateringStatus | null;
}
export interface PlantKPI{
    totalplantReferences :number,
    totalUnitsOnStock: number,
    inventoryValue:number ,
    criticalStock: number,
}
export interface Plant{
    
    id: string, name: string,
    scientificName: string,
    category: PlantCategory,
    exposition: string,
    watering: WateringStatus,
    quantity: number,
    price: number,
    image:string
   
}