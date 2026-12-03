import { createContext ,useContext,type ReactNode} from "react";
import { usePlant } from "../CustomHooks/usePlant";

export type PlantContextType = ReturnType<typeof usePlant>;
export const PlantContext = createContext<PlantContextType | null>(null);

export function PlantProvider({children}:{children:ReactNode})
{
    const PlantData = usePlant();

  return (
    <PlantContext.Provider value={PlantData}>
      {children}
    </PlantContext.Provider>
  );

}
export function usePlantContext() {
  const context = useContext(PlantContext);
  if (!context) {
    throw new Error("usePlantContext must be used within a PlantProvider");
  }
  return context;
}
