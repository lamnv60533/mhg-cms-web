import { ProductDataInterface } from "@crema/types/models/products/Products";
import { PER_PAGE } from "@csm/constants/AppConstant";
import { Status } from "@csm/constants/AppEnums";
import { ProductItem } from "@csm/constants/AppInterfaces";
import { batch, useSignal } from "@preact/signals-react";
import debounce from "lodash/debounce";
import { useCallback, useEffect, useMemo } from "react";
import { useGetDataApi } from "../APIHooks";

interface ProductsResponse {
  data?: { items: ProductItem[]; total: number };
  statusCode?: number;
}
const useProducts = () => {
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
    useGetDataApi<ProductsResponse>(
      "/v1/products",
      {
        data: { items: [], total: 0 },
        statusCode: 0,
      },
      false,
      false
    );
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

  const orderData: ProductDataInterface[] = useMemo(
    () =>
      apiData.data.items.map((item: ProductItem) => {
        return {
          id: item.id,
          name: item.product_name,
          SKU: item.product_code,
          source: item.description,
          subCategory: item.SubCategory.name,
          category: item.category.name,
          status: item.inactive ? Status.inactive : Status.inactive,
          img: item.image_url,
          note: item.product_properties,
          price: item.unit_price.toString(),
          unit: item.usage_unit_id_text,
          stockNumber: item.quantity_instock.toString(),
        };
      }),
    [apiData.data]
  );

  return {
    data: orderData,
    total: apiData.data.total ?? 0,
    page: page,
    initialUrl,
    loading,
    category,
    handleSearch,
    setQueryParams,
  };
};

export default useProducts;
