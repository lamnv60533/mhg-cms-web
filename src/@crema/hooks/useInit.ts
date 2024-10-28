import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { BaseListResponse } from "@csm/constants/AppInterfaces";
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
<<<<<<< HEAD
    try {
      const response = await getDataApi<{
        data: Category[];
      }>("/sub-category", infoViewActionsContext, {}, false);
      const data = response.data;
      categories.value = data;
    } catch {
      //
    }
=======
    const response = await getDataApi<BaseListResponse<Category>>(
      "/sub-category",
      infoViewActionsContext,
      {},
      false
    );
    const data = response;

    categories.value = data.data.items;
>>>>>>> origin/develop
  }, []);

  return { afterLoginProcess };
};

export default useInitMasterData;
