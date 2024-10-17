import { ProductDataInterface } from "@crema/types/models/products/Products";
import { PER_PAGE } from "@csm/constants/AppConstant";
import { UnitItem } from "@csm/constants/AppInterfaces";
import { batch, useSignal } from "@preact/signals-react";
import { debounce } from "lodash";
import { useCallback, useEffect, useMemo } from "react";
import { useGetDataApi } from "../APIHooks";

interface UnitsResponse {
  data?: UnitItem[];
  statusCode?: number;
}
const useUnit = () => {
  const page = useSignal(0);
  const category = useSignal<number>(undefined);
  const name = useSignal<string>(undefined);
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
  }, [page.value, category.value]);

  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<UnitsResponse>("/v1/unit", undefined, false, false);

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        batch(() => {
          console.log("handleSearch: ", value);
          name.value = value;
          page.value = 0;
        });
      },
      200,
      { leading: true }
    ),
    []
  );

  const data: ProductDataInterface[] = useMemo(
    () =>
      (apiData.data ?? []).map((item: UnitItem) => {
        return {
          id: item.id,
          unitName: item.name,
          unitCode: item.code,
          description: item.description,
        };
      }),
    [apiData.data]
  );

  return {
    data,
    total: apiData.data ?? 0,
    page: page,
    initialUrl,
    loading,
    category,
    handleSearch,
    setQueryParams,
  };
};

export default useUnit;
