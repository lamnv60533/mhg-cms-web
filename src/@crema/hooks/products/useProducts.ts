import { ProductDataInterface } from "@crema/types/models/products/Products";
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
        source: item.product_properties,
        subCategory: item.subCategory?.name,
        category: item.category?.name,
        status: item.status,
        img: item.image_url,
        note: "",
        price: item.unit_price.formatWithCommas(),
        unit: item.usage_unit_id_text,
        stockNumber: item.quantity_instock.formatWithCommas()
      };
    }
  });

  return {
    data: orderData,
    ...props
  };
};

export default useProducts;
