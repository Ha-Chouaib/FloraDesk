import { createContext ,type ReactNode} from "react";
import { usePlant } from "../CustomHooks/usePlant";

type PlantContextType = ReturnType<typeof usePlant>;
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
