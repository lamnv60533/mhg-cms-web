import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import {
  BaseListResponse,
  BaseResponse,
  ProductItem,
  UnitItem
} from "@csm/constants/AppInterfaces";
import { useSignal } from "@preact/signals-react";
import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { handleUploadImage, stringToNumber } from "../../../utils/helper";
import { getDataApi, postDataApi } from "../APIHooks";
import { useAuthUser } from "../AuthHooks";

const useProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const loading = useSignal(true);
  const infoContextView = useInfoViewActionsContext();
  const data = useSignal<{
    raw?: ProductItem;
    processedData: ProductDataInterface;
  }>({
    processedData: {}
  });
  const { user } = useAuthUser();
  const tempImageList = useSignal<
    { images?: string; blobs?: Blob; url?: string; title?: string }[]
  >([]);
  const unit = useSignal<UnitItem[]>();
  const mapData = useCallback((item: ProductItem) => {
    return {
      id: item.id,
      name: item.product_name,
      SKU: item.product_code,
      source: item.description,
      subCategory: item.subCategory?.name,
      category: item.category?.name,
      img: item.image_url,
      note: item.product_properties,
      price: item.unit_price?.formatWithCommas() ?? "",
      unitName: item.unit?.name,
      unitCode: item.unit?.code,
      unit: item.unit?.id,
      stockNumber: item.quantity_instock?.formatWithCommas() ?? "",
      imagesList: item.image,
      type: item.product_properties,
      description: item.description,
      warningInfo: item.warning_info,
      ingredients: item.ingredient,
      usageInstructions: item.product_usage,
      storageInstructions: item.preservation_info,
      packaging: item.packing_info,
      expiryDate: item.expired_date,
      shippingInfo: item.shipping_info,
      status: item.status,
      tag: item.tag ?? [],
      label: item.label
    };
  }, []);
  const init = useCallback(async () => {
    const resDetail = getDataApi<BaseResponse<ProductItem>>(
      `/products/${id}`,
      infoContextView
    );
    const resUnit = getDataApi<BaseListResponse<UnitItem>>(
      `/unit`,
      infoContextView
    );
    await Promise.all([resDetail, resUnit])
      .then((res) => {
        const item = res[0].data;
        data.value = { raw: item, processedData: mapData(item) };
        unit.value = res[1].data.items;
        tempImageList.value = item.image.map((item) => ({
          url: item.image_url,
          title: item.name_image
        }));
      })
      .finally(() => {
        loading.value = false;
      });
  }, []);

  const updateProduct = useCallback(
    async (updateData: ProductDataInterface) => {
      loading.value = true;

      const images = (
        await Promise.all(
          tempImageList.value.map((item) => {
            if (item.url) {
              return { data: { url: item.url, title: item.title } };
            }
            return handleUploadImage(item.blobs, infoContextView);
          })
        )
      ).map((item) => ({
        image_url: item.data?.url,
        name_image: item.data?.title,
        created_by: user?.displayName ?? ""
      }));

      const requestData: ProductItem = {
        ...data.value.raw,
        product_name: updateData.name,
        description: updateData.source,
        packing_info: updateData.packaging,
        ingredient: updateData.ingredients,
        product_usage: updateData.usageInstructions,
        preservation_info: updateData.storageInstructions,
        warning_info: updateData.warningInfo,
        shipping_info: updateData.shippingInfo,
        expired_date: updateData.expiryDate,
        unit: {
          id: Number(updateData.unit)
        },
        status: updateData.status,
        images: images,
        image: undefined,
        unit_price: stringToNumber(updateData.price),
        tag: updateData.tag,
        label: updateData.label
      };

      postDataApi<BaseResponse<ProductItem>>(
        "/products",
        infoContextView,
        requestData
      )
        .then((res) => {
          data.value = { raw: res.data, processedData: mapData(res.data) };
          navigate("/products/product-info");
        })
        .finally(() => {
          loading.value = false;
        });
    },
    []
  );

  useEffect(() => {
    init();
  }, [id]);

  return {
    loading,
    data: data.value.processedData ?? {},
    units: unit.value ?? [],
    updateProduct,
    tempImageList
  };
};

export default useProductDetail;
