import { ProductDataInterface } from "@crema/types/models/products/Products";
import { ProductItem } from "@csm/constants/AppInterfaces";
import useCommonGetList from "../useCommonGetList";

const useProducts = ({
  permittedRole,
  isGetAll
}: {
  permittedRole?: string[] | string;
  isGetAll?: boolean;
} = {}) => {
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
        status: item.status,
        img: item.image_url,
        type: item.product_properties,
        price: item.unit_price?.formatWithCommas(),
        unit: item.unit?.id,
        unitName: item.unit?.name,
        unitCode: item.unit?.code,
        stockNumber: item.quantity_instock?.formatWithCommas()
      };
    },
    permittedRole,
    isGetAll
  });

  return {
    data: orderData,
    ...props
  };
};

export default useProducts;
