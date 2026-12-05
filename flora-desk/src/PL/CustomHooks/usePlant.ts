import { useCallback, useState } from "react";
import { PlantService } from "../../BL/Plants.service";
import type { Plant, AddEditPlantDto, PlantCategory, WateringStatus, PlantsSaerchParams, PlantSortOptions, PlantKPI } from "../../Types/Plants.types";


export function usePlant() {
    const [srcPlants, setPlants] = useState<Plant[]>([]);
    const [plantsToDisplay, setPlantsToDisplay] = useState<Plant[]>([]);
    const [IsLoading, setIsLoading] = useState<boolean>(false);
    const [errorMsg, setError] = useState<string | null>(null);

    const addNew = useCallback(
        async (plant: Plant): Promise<Plant | null> => {

            setError(null);
            try {
                const newPlant = await PlantService.AddPlant(plant);
                setPlants(plants => [...plants, newPlant]);
                setPlantsToDisplay(plants => [...plants, newPlant]);

                return newPlant;

            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Failed to add new plant";
                setError(msg);
                return null;
            }
        }
        , []);

    const updatePlant = useCallback(
        async (id: string, plant: AddEditPlantDto): Promise<void> => {

            setError(null);
            try {
                let updatedPlant = await PlantService.EditPlant(id, plant);

                setPlants((plants) => plants.map((plt) => plt.id === id ? updatedPlant : plt))
                setPlantsToDisplay((plants) => plants.map((plt) => plt.id === id ? updatedPlant : plt))
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Failed to complate edit operation";
                setError(msg);
            }
        }
        , []);
    const findById = useCallback(
        async (id: string): Promise<Plant | null> => {

            setError(null);
            try {
                let plant: Plant = await PlantService.getById(id);
                return plant;

            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "couldn't found the target plant record";
                setError(msg);
                return null;
            }

        }
        , []);
    const deletePlant = useCallback(
        async (id: string) => {
            try {
                setError(null);
                if (await PlantService.delete(id)) {
                    setPlants(prev => prev.filter(p => p.id !== id));
                    setPlantsToDisplay(prev => prev.filter(p => p.id !== id))
                }

            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : "Delete operation failed";
                setError(msg);
            }
        }, []);
    const filterData = useCallback(
        async (searchTerm: string | null, category: PlantCategory | null, status: WateringStatus | null, sortBy: PlantSortOptions | null, getCriticalStockOnly: boolean = false, pageSize: number = 10, currentPage: number = 1) => {
            try {
                setIsLoading(true);
                setError(null);
                let data
                if (getCriticalStockOnly) {
                    data = srcPlants.filter(p => p.quantity <= 5);
                } else {
                    const searchParams: PlantsSaerchParams = { name: searchTerm, category: category, watering: status }
                    data = ((await PlantService.FilterData(searchParams)) ?? []) as Plant[];
                    setPlants(data);
                }


                const totalItems = data.length;
                const totalPages = Math.ceil(totalItems / pageSize);
                const safePage = Math.max(1, Math.min(currentPage, totalPages || 1));
                const startIndex = (safePage - 1) * pageSize;

                const ordered = sortBy ? (sortPlants(data, sortBy) as Plant[]) : data;


                setPlantsToDisplay(ordered.slice(startIndex, startIndex + pageSize));

                return { totalItems, totalPages };

            } catch (err) {
                const msg = err instanceof Error ? err.message : "Couldn't load data!";
                setError(msg);
                return { totalItems: 0, totalPages: 1 }
            } finally {
                setIsLoading(false)
            }
        }
        , []);

    function sortPlants(list: Plant[], sortBy: PlantSortOptions): Plant[] {
        const copy = [...list];
        switch (sortBy) {
            case "nameAsc": return copy.sort((a, b) => a.name.localeCompare(b.name));
            case "nameDesc": return copy.sort((a, b) => b.name.localeCompare(a.name));
            case "priceAsc": return copy.sort((a, b) => a.price - b.price);
            case "priceDesc": return copy.sort((a, b) => b.price - a.price);
            case "quantityAsc": return copy.sort((a, b) => a.quantity - b.quantity);
            case "quantityDesc": return copy.sort((a, b) => b.quantity - a.quantity);
            default: return copy;
        }
    }


    const getDashoardKPIs = useCallback(async (): Promise<PlantKPI | null> => {
        try {
            setIsLoading(true);
            setError(null);
            const stats: PlantKPI = await PlantService.getKPIs();

            const { criticalStock, inventoryValue, totalUnitsOnStock, totalplantReferences } = stats;
            const kpis = {
                criticalStock, inventoryValue, totalUnitsOnStock, totalplantReferences
            }

            return kpis;

        } catch (err) {
            const msg = err instanceof Error ? err.message : "Couldn't load data!";
            setError(msg);
            return null;
        } finally { setIsLoading(false) }

    }, []);




    return {
        srcPlants,
        plantsToDisplay,
        IsLoading,
        errorMsg,

        addNew,
        updatePlant,
        findById,
        deletePlant,
        filterData,
        sortPlants,
        getDashoardKPIs
    }





}