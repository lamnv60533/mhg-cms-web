import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import { USER } from "@csm/constants/AppConstant.ts";
import { Status } from "@csm/constants/AppEnums.ts";
import {
  BaseListResponse,
  BaseResponse,
  CategoryAssign,
  Customer,
  CustomerItem,
  NotificationMasterItem,
  RoleAssign,
  subCategories
} from "@csm/constants/AppInterfaces.ts";
import { UserDataType, UserInfoType } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { handleUploadImage } from "../../../utils/helper";

interface formData {
  roles?: RoleAssign[];
  customers?: Customer;
  categories?: CategoryAssign[];
  userInfo: UserInfoType;
  avatar?: string;
  moreInfo?: {
    email?: string;
    sex?: string;
    date_of_birth?: string;
    website?: string;
    note?: string;
  };
  notify?: NotificationMasterItem[];
}

export const useCustomerUserAdd = (isEdit: boolean) => {
  const { updateUserInfo } = useJWTAuthActions();
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { state }: { state: { item: UserDataType } } = location;
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      roles: isEdit
        ? state?.item?.role.map((item) => ({
            id: item.id,
            role: item.name,
            description: item.description,
            isAssigned: true
          }))
        : ([] as RoleAssign[]),
      customers: isEdit
        ? {
            label: `${state?.item?.customer?.account_number} - ${state?.item?.customer?.account_name}`,
            value: state?.item?.customer?.id
          }
        : null,
      categories: [] as CategoryAssign[],
      avatar: isEdit ? state?.item?.avatar : "",
      userInfo: {
        surname: isEdit ? state?.item?.surname : "",
        name: isEdit ? state?.item?.name : "",
        user_name: isEdit ? state?.item?.user_name : "",
        telephone_number: isEdit ? state?.item?.telephone_number : "",
        password: undefined,
        passwordConfirm: undefined,
        status: isEdit ? state?.item?.status : Status.active,
        is_force_password_change: isEdit
          ? state?.item?.is_force_password_change
          : true
      } as UserInfoType,
      moreInfo: {
        email: isEdit ? state?.item?.email : "",
        sex: isEdit ? state?.item?.sex : "",
        date_of_birth: isEdit ? state?.item?.date_of_birth : null,
        website: isEdit ? state?.item?.website : "",
        note: isEdit ? state?.item?.note : ""
      },
      notify: isEdit
        ? state?.item?.notification_user_config.map((item) => ({
            isActive: item.is_active,
            value: item?.id,
            label: item.notificationMaster.name,
            notificationMasterId: item?.notificationMasterId ?? undefined
          }))
        : ([] as NotificationMasterItem[])
    }
  });
  const customers = useSignal<Customer[]>([]);
  const subCategories = useSignal<CategoryAssign[]>([]);
  const imageFile = useSignal<Blob>();
  const loading = useSignal<boolean>(false);

  const handleBack = () => {
    navigate(-1);
  };

  const onChanged = async (file: Blob) => {
    if (!file) return;
    imageFile.value = file;
  };

  const onSubmit = async (data: formData) => {
    try {
      console.log(data);
      return;
      const role = data.roles.filter((item) => item.isAssigned);
      const customerId = data.customers?.value;
      const notificationServices = [];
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
          "avatar",
          imageRes?.data?.url ??
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s"
        );
      }

      data.notify?.forEach((item) => {
        notificationServices.push(
          postDataApi("/notification-user-config", infoViewActionsContext, {
            id: item.value ?? undefined,
            notificationMaster: { id: item.notificationMasterId ?? item.value },
            is_active: item.isActive,
            user: isEdit
              ? {
                  id: state?.item.id
                }
              : undefined
          })
        );
      });
      const notifyRes = (await Promise.allSettled(
        notificationServices
      )) as PromiseFulfilledResult<BaseResponse<NotificationMasterItem>>[];
      const result = await postDataApi<BaseResponse<UserDataType>>(
        "/users",
        infoViewActionsContext,
        {
          id: isEdit ? state?.item.id : null,
          ...data.userInfo,
          ...data.moreInfo,
          notification_user_config: notifyRes.map((item) => item.value.data),
          created_at: new Date().toJSON(),
          avatar: methods.getValues().avatar,
          customer: customerId ? { id: customerId } : null,
          subCategories: methods
            .getValues()
            .categories.map((item) => ({ id: item.value })),
          ...(role.length ? { role } : undefined)
        }
      );
      updateUserInfo(result.data);
      navigate(USER);
    } catch (error) {
      /* empty */
    }
  };

  const getCustomers = async () => {
    loading.value = true;
    try {
      const promises = [
        getDataApi<BaseListResponse<CustomerItem>>(
          "/customer",
          infoViewActionsContext
        ),
        getDataApi<BaseListResponse<subCategories>>(
          "sub-category",
          infoViewActionsContext
        )
      ];
      const res = await Promise.all(promises);
      loading.value = false;
      subCategories.value = (res[1].data.items as subCategories[])
        .map((item) => {
          return {
            group: `${item.category.async_id} - ${item.category.name}`,
            label: `${item.async_id} - ${item.name}`,
            value: item.id
          };
        })
        .sort((a, b) => a.group.localeCompare(b.group));

      methods.setValue(
        "categories",
        methods?.getValues("categories").length
          ? methods?.getValues("categories")
          : state?.item?.subCategories.map((item) => {
              return subCategories.value.find(
                (subItem) => subItem.value === item.id
              );
            })
      );
      customers.value = res[0].data.items.map((item) => {
        return {
          label: `${item.account_number} - ${item.account_name}`,
          value: item.id
        };
      });
    } catch (error) {
      loading.value = false;
    }
  };
  useEffect(() => {
    getCustomers();
  }, []);

  return {
    methods,
    customers,
    subCategories,
    loading,
    onChanged,
    handleBack,
    onSubmit
  };
};
