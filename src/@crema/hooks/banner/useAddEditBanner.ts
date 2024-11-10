import { useSignal } from "@preact/signals-react";
import { useForm, ControllerRenderProps } from "react-hook-form";
import {
  CategoryAssign,
  BaseListResponse,
  subCategories
} from "@csm/constants/AppInterfaces.ts";
import { Status } from "@csm/constants/AppEnums.ts";
import { useEffect } from "react";
import { getDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { BannerList } from "@csm/types/UserApp.ts";

export const useAddEditBanner = () => {
  const methods = useForm({
    defaultValues: {
      name: "",
      categories: [] as CategoryAssign[],
      url: "",
      status: Status.active
    }
  });
  const infoViewActionsContext = useInfoViewActionsContext();
  const collapsedGroups = useSignal({});
  const selectedSubCategories = methods.watch("categories") as CategoryAssign[];
  const subCategories = useSignal<CategoryAssign[]>();

  const handleToggleGroup = (group) => {
    collapsedGroups.value = {
      ...collapsedGroups.value,
      [group]: !collapsedGroups.value[group]
    };
  };

  const isGroupSelected = (groupOptions: CategoryAssign[]) => {
    return groupOptions.every((option) =>
      selectedSubCategories.some((item) => item.value === option.value)
    );
  };

  const handleSelectAll = (
    groupOptions: CategoryAssign[],
    field: ControllerRenderProps<
      {
        name: string;
        categories: CategoryAssign[];
        url: string;
        status: Status;
      },
      "categories"
    >
  ) => {
    let newSelectedItems: CategoryAssign[];
    const allSelected = isGroupSelected(groupOptions);

    if (allSelected) {
      newSelectedItems = selectedSubCategories.filter(
        (item) => !groupOptions.some((option) => option.value === item.value)
      );
    } else {
      newSelectedItems = [
        ...selectedSubCategories,
        ...groupOptions.filter(
          (option) =>
            !selectedSubCategories.some((item) => item.value === option.value)
        )
      ];
    }
    // methods.setValue("categories", newSelectedItems);
    field.onChange(newSelectedItems);
  };

  const handleFileChanged = (files: Blob[]) => {
    console.log(files);
  };

  const onSubmit = (data: BannerList) => {
    console.log("=>(useAddEditBanner.ts:79) data", data);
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
    collapsedGroups,
    selectedSubCategories,
    subCategories,
    onSubmit,
    handleToggleGroup,
    isGroupSelected,
    handleSelectAll,
    handleFileChanged
  };
};
