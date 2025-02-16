import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import { USER } from "@csm/constants/AppConstant.ts";
import { Status, UserTab } from "@csm/constants/AppEnums.ts";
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
import {
  RoleDataType,
  UserDataType,
  UserInfoType
} from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { isEmpty, isNull } from "lodash";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { handleUploadImage } from "../../../utils/helper";
import { useAuthUser } from "../AuthHooks";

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

export const useUserAdd = (isEdit: boolean) => {
  const { updateUserInfo } = useJWTAuthActions();
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { state }: { state: { item: UserDataType } } = location;
  const [value, setValue] = useState<UserTab>(UserTab.User);
  const navigate = useNavigate();
  const { user } = useAuthUser();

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
  const customers = useSignal<Customer[]>();
  const subCategories = useSignal<CategoryAssign[]>();
  const imageFile = useSignal<Blob>();
  const loading = useSignal<boolean>(false);

  const handleBack = () => {
    navigate(-1);
  };

  const onChanged = async (file: Blob) => {
    if (!file) return;
    imageFile.value = file;
  };

  const handleCheckRequiredField = (data: formData) => {
    if (
      Object.values(data.userInfo).some((item) => item === "") &&
      value !== UserTab.User
    ) {
      setValue(UserTab.User);
      setTimeout(() => {
        Object.keys(data.userInfo).forEach((item: keyof UserInfoType) => {
          if (data.userInfo[item] === "") {
            methods.trigger(`userInfo.${item}`);
          }
        });
      });

      return false;
    }
    if (
      (isNull(data.moreInfo.email) || isEmpty(data.moreInfo.email)) &&
      value !== UserTab.MoreInfo
    ) {
      setValue(UserTab.MoreInfo);
      setTimeout(() => {
        methods.trigger(`moreInfo.email`);
      });

      return false;
    }

    return true;
  };

  const onSubmit = async (data: formData) => {
    if (!handleCheckRequiredField(data)) return;

    try {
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
          created_by: user?.displayName ?? "",
          ...(role.length ? { role } : undefined)
        }
      );
      updateUserInfo(result.data);
      navigate(USER);
    } catch (error) {
      /* empty */
    }
  };

  const getRoleData = async () => {
    loading.value = true;
    try {
      const roleRes = await getDataApi<BaseListResponse<RoleDataType>>(
        "/role",
        infoViewActionsContext
      );
      loading.value = false;
      methods.setValue(
        "roles",
        roleRes.data?.items?.map((item) => {
          return {
            id: item.id,
            role: item.name,
            description: item.description,
            isAssigned:
              methods.getValues().roles.find((role) => role?.role === item.name)
                ?.isAssigned ?? false
          };
        })
      );
    } catch (error) {
      loading.value = false;
    }
  };

  const getNotificationMaster = async () => {
    loading.value = true;
    try {
      const notificationMasterRes = await getDataApi<
        BaseListResponse<NotificationMasterItem>
      >("/notification-master", infoViewActionsContext);
      loading.value = false;

      methods.setValue(
        "notify",
        notificationMasterRes.data.item.map((item) => {
          const notifyItem = methods
            .getValues()
            ?.notify.find(
              (notifyItem) => notifyItem.notificationMasterId === item.id
            );

          return {
            label: item.name,
            value: notifyItem?.value ?? item?.id,
            isActive: notifyItem?.isActive ?? item.is_active,
            notificationMasterId: item.id ?? undefined
          };
        })
      );
    } catch (error) {
      loading.value = false;
    }
  };

  const getCustomers = async () => {
    loading.value = true;
    try {
      const promises = [
        getDataApi<BaseListResponse<CustomerItem>>(
          "/customer",
          infoViewActionsContext,
          {
            without_user: true
          }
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
      if (
        !customers.value.some((item) => item.value === state.item.customer.id)
      )
        customers.value.unshift({
          label: `${state.item?.customer?.account_number} - ${state.item?.customer?.account_name}`,
          value: state.item?.customer?.id
        });
    } catch (error) {
      loading.value = false;
    }
  };

  useEffect(() => {
    if (value === UserTab.RoleAssign) getRoleData();
    if (value === UserTab.CustomerCategoryAssign) getCustomers();
    if (value === UserTab.Notify) getNotificationMaster();
  }, [value]);

  return {
    value,
    methods,
    customers,
    subCategories,
    loading,
    onChanged,
    setValue,
    handleBack,
    onSubmit
  };
};
