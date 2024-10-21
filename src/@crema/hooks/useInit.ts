import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { signal } from "@preact/signals-react";
import { useCallback } from "react";
import { getDataApi } from "./APIHooks";

interface Category {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
  category: any[];
}

export const categories = signal<Category[]>([]);
const useInitMasterData = () => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const afterLoginProcess = useCallback(async () => {
    try {
      const response = await getDataApi<{
        data: Category[];
      }>("/sub-category", infoViewActionsContext, {}, false);
      const data = response.data;
      categories.value = data;
    } catch {
      //
    }
  }, []);

  return { afterLoginProcess };
};

export default useInitMasterData;
