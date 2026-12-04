export type PlantCategory = "Aromatique"| "Plante d'intérieur"|"Arbre fruitier"|"Succulente";
export type WateringStatus = "Fréquent" | "Faible" | "Modéré";
export type Exposition = "Mi-ombre"|"Plein soleil"|"Lumière indirecte"|"Ombre";
export type PlantSortOptions = "nameAsc" | "nameDesc" | "priceAsc" | "priceDesc" | "qunatityAsc" | "quantityDesc";
export type KpiIconKey = "plants" | "boxes" | "value" | "alert";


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


export interface KpiItem {
  label: string;
  value: string;
  iconKey: KpiIconKey;
  cardStyle: string;
  iconWrapperStyle: string;
  labelStyle: string;
  valueStyle: string;
}

export interface DashboardKpiObject {
  totalplantReferences: KpiItem;
  totalUnitsOnStock: KpiItem;
  inventoryValue: KpiItem;
  criticalStock: KpiItem;
}