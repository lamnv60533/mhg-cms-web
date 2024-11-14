import { useSignal, Signal } from "@preact/signals-react";
import { useForm } from "react-hook-form";
import {
  CategoryAssign,
  BaseListResponse,
  subCategories,
  BaseResponse,
  Customer
} from "@csm/constants/AppInterfaces.ts";
import { Status } from "@csm/constants/AppEnums.ts";
import { useEffect } from "react";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { UserDataType, BannerType } from "@csm/types/UserApp.ts";
import userInfo from "@crema/components/AppLayout/components/UserInfo";
import dayjs from "dayjs";
import { handleUploadImage } from "../../../utils/helper";

export const useAddEditBanner = (
  isOpen: Signal<boolean>,
  getData: () => void,
  item: Signal<BannerType>
) => {
  const methods = useForm({
    defaultValues: {
      name: "",
      screen_name: "",
      sub_categories: [] as Customer[],
      link_url: "",
      status: Status.active,
      start_date: dayjs().toJSON(),
      end_date: dayjs().toJSON(),
      image_url: ""
    }
  });
  const infoViewActionsContext = useInfoViewActionsContext();
  const selectedSubCategories = methods.watch("sub_categories") as Customer[];
  const subCategories = useSignal<Customer[]>();
  const imageFile = useSignal<Blob>();

  const handleFileChanged = (file: Blob) => {
    if (!file) return;
    imageFile.value = file;
  };

  const handleClose = () => {
    methods.reset();
    item.value = undefined;
    isOpen.value = false;
  };

  const onSubmit = async (data: BannerType) => {
    if (imageFile.value) {
      // TBD upload to imgur sever waiting BE
      const imageRes = (await handleUploadImage(
        imageFile.value,
        infoViewActionsContext
      )) as BaseResponse<{
        url: string;
      }>;
      // TBD mock link image
      methods.setValue(
        "image_url",
        imageRes?.data?.url ??
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s"
      );
    }

    await postDataApi<BaseResponse<UserDataType>>(
      "/banner",
      infoViewActionsContext,
      {
        id: item ? item.value?.id : undefined,
        ...data,
        created_at: new Date().toJSON(),
        created_by: userInfo.displayName,
        image_url: methods.getValues()?.image_url,
        sub_categories: selectedSubCategories.map((item) => ({
          id: Number(item.value)
        }))
      }
    );
    isOpen.value = false;
    setTimeout(() => {
      methods.reset();
      item.value = undefined;
      getData();
    });
  };

  useEffect(() => {
    getDataApi<BaseListResponse<subCategories>>(
      "sub-category",
      infoViewActionsContext
    ).then((res) => {
      subCategories.value = (res.data.items as subCategories[]).map((item) => {
        return {
          label: `${item.async_id} ${item.name}`,
          value: String(item.id)
        };
      });
    });
  }, []);

  useEffect(() => {
    if (item) {
      methods.reset({
        name: item.value?.name ?? "",
        screen_name: item.value?.screen_name ?? "",
        sub_categories:
          item.value?.sub_categories.map((item) => ({
            label: `${item.async_id} ${item.name}`,
            value: item.id
          })) ?? ([] as CategoryAssign[]),
        link_url: item.value?.link_url ?? "",
        status: (item.value?.status as Status) ?? Status.active,
        start_date: item.value?.start_date ?? dayjs().toJSON(),
        end_date: item.value?.end_date ?? dayjs().toJSON(),
        image_url: item.value?.image_url ?? ""
      });
    }
  }, [isOpen.value]);

  return {
    methods,
    selectedSubCategories,
    subCategories,
    handleClose,
    onSubmit,
    handleFileChanged
  };
};
