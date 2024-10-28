import { ProductDataInterface } from "@crema/types/models/products/Products";
import { Status } from "@csm/constants/AppEnums";
import { BaseResponse, ProductItem } from "@csm/constants/AppInterfaces";
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { useGetDataApi } from "../APIHooks";

const useProductDetail = () => {
  const { id } = useParams();
  const [{ apiData, loading }] = useGetDataApi<BaseResponse<ProductItem>>(
    `/products/${id}`,
    {
      data: null,
      statusCode: 0,
    },
    false
  );

  const data: ProductDataInterface = useMemo(() => {
    if (!apiData.data) return null;
    const item = apiData.data;
    return {
      id: item.id,
      name: item.product_name,
      SKU: item.product_code,
      source: item.description,
      subCategory: item.subCategory.name,
      category: item.category.name,
      status: item.inactive ? Status.inactive : Status.inactive,
      img: item.image_url,
      note: item.product_properties,
      price: item.unit_price.toLocaleString(),
      unit: item.usage_unit_id_text,
      stockNumber: item.quantity_instock.toLocaleString(),
    };
  }, [apiData.data]);

  return { loading, data: data ?? {} };
};

export default useProductDetail;
