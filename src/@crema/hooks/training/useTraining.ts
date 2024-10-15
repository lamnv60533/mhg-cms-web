import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { PER_PAGE } from "@csm/constants/AppConstant";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { useSignal } from "@preact/signals-react";
import { useCallback, useEffect } from "react";
import { deleteDataApi, useGetDataApi } from "../APIHooks";

interface TraingResponse {
  data?: { items?: TrainingItem[]; total?: number };
  statusCode?: number;
}
const useTraining = () => {
  const page = useSignal(0);
  const category = useSignal<number>(undefined);
  const infoViewActionsContext = useInfoViewActionsContext();
  const getData = useCallback(() => {
    setQueryParams({
      page: page.value + 1,
      perPage: PER_PAGE,
      category_id: category.value >= 0 ? category.value : undefined,
    });
  }, [page.value, category.value]);

  useEffect(() => {
    getData();
  }, [page.value, category.value]);

  const handleRemove = async (id: string) => {
    await deleteDataApi(`/v1/training/${id}`, infoViewActionsContext);
    getData();
  };

  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<TraingResponse>("/v1/training", undefined, false, false);

  return {
    data: apiData.data?.items ?? [],
    total: apiData.data?.total ?? 0,
    page: page,
    initialUrl,
    loading,
    category,
    handleRemove,
    setQueryParams,
  };
};

export default useTraining;
