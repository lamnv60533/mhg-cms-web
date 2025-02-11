import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import { ProductItem } from "@csm/constants/AppInterfaces";
import { postDataApi } from "../APIHooks";
import useCommonGetList from "../useCommonGetList";

const useProducts = ({
  permittedRole,
  isGetAll
}: {
  permittedRole?: string[] | string;
  isGetAll?: boolean;
} = {}) => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const handleSyncProduct = (sub_category_id: string | number) => {
    return postDataApi(
      `products/sync/${sub_category_id}`,
      infoViewActionsContext,
      {},
      true
    )
      .then(() => {
        infoViewActionsContext.showMessage({
          title: "Đồng bộ dữ liệu",
          message: "Đồng bộ dữ liệu thành công"
        });
      })
      .catch(() => {
        infoViewActionsContext.fetchError({
          title: "Đồng bộ dữ liệu",
          message: "Đồng bộ dữ liệu thất bại"
        });
      });
  };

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
        img: item.image_url ?? item.image?.[0]?.image_url,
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
    handleSyncProduct,
    ...props
  };
};

export default useProducts;
