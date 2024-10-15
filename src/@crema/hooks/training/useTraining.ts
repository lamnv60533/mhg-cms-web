import { PER_PAGE } from "@csm/constants/AppConstant";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { useSignal } from "@preact/signals-react";
import { useEffect } from "react";
import { useGetDataApi } from "../APIHooks";

interface TraingResponse {
  data?: { items?: TrainingItem[]; total?: number };
  statusCode?: number;
}
const useTraining = () => {
  const page = useSignal(0);

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  useEffect(() => {
    setQueryParams({ page: page.value + 1, perPage: PER_PAGE });
  }, [page.value]);

  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<TraingResponse>("/training", undefined, false, false);

  // const updateTraining = (id: number, data: TrainingItem) => {
  //   const updatedData = apiData.data?.items?.map((item) =>
  //     item.id === id ? data : item
  //   );
  //   setQueryParams({ data: updatedData });
  // }

  return {
    data: apiData.data?.items ?? [],
    total: apiData.data?.total ?? 0,
    page: page,
    initialUrl,
    loading,
    setQueryParams,
  };
};

export default useTraining;
