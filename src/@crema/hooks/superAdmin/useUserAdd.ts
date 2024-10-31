import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  BaseListResponse,
  CustomerItem,
  Customer,
  CategoryAssign,
  RoleAssign,
  BaseResponse,
  NotificationMasterItem,
} from "@csm/constants/AppInterfaces.ts";
import { Status, UserTab, Gender } from "@csm/constants/AppEnums.ts";
import {
  getDataApi,
  postDataApi,
  uploadDataApi,
} from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import {
  RoleDataType,
  UserDataType,
  UserInfoType,
} from "@csm/types/UserApp.ts";
import dayjs from "dayjs";
import { USER } from "@csm/constants/AppConstant.ts";

interface formData {
  roles?: RoleAssign[];
  customers?: Customer;
  categories?: CategoryAssign[];
  userInfo: UserInfoType;
  avatar?: string;
  moreInfo?: {
    email?: string;
    sex?: Gender;
    date_of_birth?: string;
    website?: string;
    note?: string;
  };
  notify?: NotificationMasterItem[];
}

export const useUserAdd = (isEdit: boolean) => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { state }: { state: { id: string } } = location;
  const [value, setValue] = useState<UserTab>(UserTab.User);
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      roles: [] as RoleAssign[],
      customers: null,
      categories: [] as CategoryAssign[],
      avatar: "",
      userInfo: {
        surname: "",
        name: "",
        user_name: "",
        telephone_number: "",
        password: "",
        passwordConfirm: "",
        status: Status.active,
        is_force_password_change: true,
      } as UserInfoType,
      moreInfo: {
        email: "",
        sex: "" as Gender,
        date_of_birth: null,
        website: "",
        note: "",
      },
      notify: [] as NotificationMasterItem[],
    },
  });
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [notificationUserConfig, setNotificationUserConfig] = useState<
    NotificationMasterItem[]
  >([]);
  const [imageFile, setImageFile] = useState<Blob>();
  const CLIENT_ID = "f687765d470de53";

  const handleBack = () => {
    navigate(-1);
  };

  const onChanged = async (file: Blob) => {
    if (!file) return;
    setImageFile(file);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      // TBD Upload to mock sever waiting BE
      return await uploadDataApi(
        "https://api.imgur.com/3/image",
        infoViewActionsContext,
        formData,
        true,
        null,
        false,
        {
          Authorization: `Client-ID ${CLIENT_ID}`,
        },
      );
    } catch (error) {
      return {};
    }
  };

  const onSubmit = async (data: formData) => {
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

      return;
    }

    try {
      const role = data.roles.filter((item) => item.isAssigned);
      const customerId = data.customers?.value;
      const notificationServices = [];
      if (imageFile) {
        // TBD upload to imgur sever waiting BE
        const imageRes = (await handleUpload()) as BaseResponse<{
          link: string;
        }>;
        // TBD mock link image
        methods.setValue(
          "avatar",
          imageRes?.data?.link ??
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s",
        );
      }
      data.notify?.forEach((item) => {
        const notifyUserIndex = notificationUserConfig.findIndex(
          (notifyItem) => notifyItem.notificationMasterId === item.value,
        );
        notificationServices.push(
          postDataApi("/notification-user-config", infoViewActionsContext, {
            id:
              notifyUserIndex === -1
                ? undefined
                : notificationUserConfig[notifyUserIndex].id,
            notificationMaster: { id: item.value },
            is_active: item.isActive,
            user: isEdit
              ? {
                  id: state.id,
                }
              : undefined,
          }),
        );
      });
      const notifyRes = (await Promise.allSettled(
        notificationServices,
      )) as PromiseFulfilledResult<BaseResponse<NotificationMasterItem>>[];
      await postDataApi("/users", infoViewActionsContext, {
        id: isEdit ? state.id : null,
        ...data.userInfo,
        ...data.moreInfo,
        notification_user_config: notifyRes.map((item) => item.value.data),
        created_at: new Date().toJSON(),
        avatar: methods.getValues().avatar,
        customer: customerId ? { id: customerId } : null,
        ...(role.length ? { role } : undefined),
      });
      navigate(USER);
    } catch (error) {
      /* empty */
    }
  };

  const getRoleData = async () => {
    const roleRes = await getDataApi<BaseListResponse<RoleDataType>>(
      "/role",
      infoViewActionsContext,
    );
    methods.setValue(
      "roles",
      roleRes.data?.items?.map((item) => {
        return {
          id: item.id,
          role: item.name,
          description: item.description,
          isAssigned:
            methods.getValues().roles.find((role) => role?.role === item.name)
              ?.isAssigned ?? false,
        };
      }),
    );
  };

  const getNotificationMaster = async () => {
    const notificationMasterRes = await getDataApi<
      BaseListResponse<NotificationMasterItem>
    >("/notification-master", infoViewActionsContext);
    methods.setValue(
      "notify",
      notificationMasterRes.data.item.map((item, index) => {
        return {
          label: item.name,
          value: item.id,
          isActive:
            methods.getValues()?.notify[index]?.isActive ??
            notificationUserConfig.find(
              (notifyUserConfig) =>
                notifyUserConfig.notificationMasterId === item.id,
            )?.is_active ??
            item.is_active,
        };
      }),
    );
  };

  const getCustomers = async () => {
    const customerRes = await getDataApi<BaseListResponse<CustomerItem>>(
      "/customer",
      infoViewActionsContext,
    );
    setCustomers(
      customerRes.data.items.map((item) => {
        return {
          label: `${item.account_number} ${item.account_name}`,
          value: item.id,
        };
      }),
    );
  };

  const getUserById = async () => {
    const userRes = await getDataApi<BaseResponse<UserDataType>>(
      `/users/${state.id}`,
      infoViewActionsContext,
    );
    methods.setValue("userInfo", {
      surname: userRes?.data?.surname ?? "",
      name: userRes?.data?.name ?? "",
      user_name: userRes?.data?.user_name ?? "",
      telephone_number: userRes?.data?.telephone_number ?? "",
      password: userRes?.data?.password ?? "",
      passwordConfirm: userRes?.data?.password ?? "",
      status: (userRes?.data?.status as Status) ?? Status.active,
      is_force_password_change: userRes?.data?.is_force_password_change ?? true,
    });
    methods.setValue("moreInfo", {
      email: userRes?.data?.email ?? "",
      sex: (userRes?.data?.sex ?? "") as Gender,
      date_of_birth: dayjs(userRes?.data?.date_of_birth) ?? null,
      website: userRes?.data?.website ?? "",
      note: userRes?.data?.note ?? "",
    });
    const roleAssign = userRes?.data?.role.map((item) => ({
      id: item.id,
      role: item.name,
      description: item.description,
      isAssigned: true,
    }));
    methods.setValue("roles", roleAssign);
    methods.setValue("avatar", userRes?.data?.avatar);
    methods.setValue("customers", {
      label: `${userRes?.data?.customer?.account_number} ${userRes?.data?.customer?.account_name}`,
      value: userRes?.data?.customer?.id,
    });
    setNotificationUserConfig(userRes?.data?.notification_user_config);
  };

  useEffect(() => {
    if (value === UserTab.RoleAssign) getRoleData();
    if (value === UserTab.CustomerCategoryAssign) getCustomers();
    if (value === UserTab.Notify) getNotificationMaster();
  }, [value]);

  useEffect(() => {
    if (isEdit) {
      getUserById();
    }
  }, []);

  return {
    value,
    methods,
    customers,
    onChanged,
    setValue,
    handleBack,
    onSubmit,
  };
};
