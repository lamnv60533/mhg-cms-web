import { useSignal, Signal } from "@preact/signals-react";
import { useForm } from "react-hook-form";
import {
  CategoryAssign,
  BaseListResponse,
  subCategories,
  BaseResponse
} from "@csm/constants/AppInterfaces.ts";
import { Status } from "@csm/constants/AppEnums.ts";
import { useEffect } from "react";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { BannerForm, UserDataType } from "@csm/types/UserApp.ts";
import { handleUploadImage } from "../../../utils/helper";
import userInfo from "@crema/components/AppLayout/components/UserInfo";

export const useAddEditBanner = (isOpen: Signal<boolean>) => {
  const methods = useForm({
    defaultValues: {
      name: "",
      screen_name: "",
      sub_categories: [] as CategoryAssign[],
      link_url: "",
      status: Status.active,
      start_date: "",
      end_date: "",
      imageLink: ""
    }
  });
  const infoViewActionsContext = useInfoViewActionsContext();
  const selectedSubCategories = methods.watch(
    "sub_categories"
  ) as CategoryAssign[];
  const subCategories = useSignal<CategoryAssign[]>();
  const imageFile = useSignal<Blob>();
  const isEdit = useSignal<boolean>(false);
  const item = useSignal<BannerForm>();

  const handleFileChanged = (file: Blob) => {
    if (!file) return;
    imageFile.value = file;
  };

  const onSubmit = async (data: BannerForm) => {
    console.log("=>(useAddEditBanner.ts:79) data", data);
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
        "imageLink",
        imageRes?.data?.url ??
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s"
      );
    }

    await postDataApi<BaseResponse<UserDataType>>(
      "/banner",
      infoViewActionsContext,
      {
        id: isEdit.value ? item.value?.id : null,
        created_at: new Date().toJSON(),
        created_by: userInfo.displayName,
        imageLink: methods.getValues().imageLink,
        subCategories: methods
          .getValues()
          .sub_categories.map((item) => ({ id: item.value }))
      }
    );
    isOpen.value = false;
  };

  useEffect(() => {
    getDataApi<BaseListResponse<subCategories>>(
      "sub-category",
      infoViewActionsContext
    ).then((res) => {
      subCategories.value = (res.data.items as subCategories[])
        .map((item) => {
          return {
            group: `${item.category.async_id} ${item.category.name}`,
            label: `${item.async_id} ${item.name}`,
            value: item.id
          };
        })
        .sort((a, b) => a.group.localeCompare(b.group));
    });
  }, []);

  return {
    methods,
    selectedSubCategories,
    subCategories,
    onSubmit,
    handleFileChanged
  };
};
