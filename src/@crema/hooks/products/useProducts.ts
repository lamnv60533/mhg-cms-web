import { ProductDataInterface } from "@crema/types/models/products/Products";
import { Status } from "@csm/constants/AppEnums";
import { ProductItem } from "@csm/constants/AppInterfaces";
import useCommonGetList from "../useCommonGetList";

interface ProductsResponse {
  data?: { items: ProductItem[]; total: number };
  statusCode?: number;
}
const useProducts = () => {
  const { data: orderData, ...props } = useCommonGetList<
    ProductItem,
    ProductDataInterface
  >({
    url: "/products",
    mapData: (item) => {
      return {
        id: item.id,
        name: item.product_name,
        SKU: item.product_code,
        source: item.description,
        subCategory: item.subCategory?.name,
        category: item.category?.name,
        status: item.inactive ? Status.inactive : Status.inactive,
        img: item.image_url,
        note: item.product_properties,
        price: item.unit_price.toLocaleString(),
        unit: item.usage_unit_id_text,
        stockNumber: item.quantity_instock.toLocaleString(),
      };
    },
  });

  return {
    data: orderData,
    ...props,
  };
};

export default useProducts;
