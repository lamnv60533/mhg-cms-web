import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { PER_PAGE } from "@csm/constants/AppConstant";
import { Status } from "@csm/constants/AppEnums";
import { BaseListResponse } from "@csm/constants/AppInterfaces";
import { batch, useSignal } from "@preact/signals-react";
import { debounce } from "lodash";
import { useCallback, useEffect, useMemo } from "react";
import { deleteDataApi, patchDataApi, postDataApi, useGetDataApi } from "./APIHooks";

const useCommonGetList = <T, D = T>({
  url,
  mapData,
}: {
  url: string;
  mapData?: (item: T) => D;
}) => {
  const page = useSignal(0);
  const name = useSignal<string>(undefined);
  const category = useSignal<number>(undefined);
  const infoViewActionsContext = useInfoViewActionsContext();
  const getData = useCallback(() => {
    setQueryParams({
      page: page.value + 1,
      perPage: PER_PAGE,
      name: name.value,
      category_id: category.value >= 0 ? category.value : undefined,
    });
  }, [page.value, category.value, name.value]);

  useEffect(() => {
    getData();
  }, [page.value, category.value, name.value]);

  const handleRemove = async (id: string) => {
    await deleteDataApi(`${url}/${id}`, infoViewActionsContext);
    getData();
  };

  const handleUpdateStatus = async (id: string, status: Status) => {
    await patchDataApi(`${url}/${id}`, infoViewActionsContext, { status });
    getData();
  };

  const handleUpdateStatusNotId = async (id: string, status: Status) => {
    await postDataApi(`${url}`, infoViewActionsContext, { status, id })
    getData()
  }

  const [{ apiData, initialUrl, loading }, { setQueryParams }] = useGetDataApi<
    BaseListResponse<T>
  >(
    url,
    {
      data: {
        items: [],
        total: 0,
      },
    },
    false,
    false
  );

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        batch(() => {
          name.value = value;
          page.value = 0;
        });
      },
      200,
      { leading: true }
    ),
    []
  );

  const data: D[] = useMemo(
    () =>
      mapData
        ? apiData.data.items.map(mapData)
        : (apiData.data.items as unknown as D[]),
    [apiData.data]
  );

  return {
    data: data ?? [],
    total: apiData.data?.total ?? 0,
    page: page,
    initialUrl,
    loading,
    category,
    handleSearch,
    getData,
    handleUpdateStatus,
    handleUpdateStatusNotId,
    handleRemove,
    setQueryParams,
  };
};

export default useCommonGetList;
