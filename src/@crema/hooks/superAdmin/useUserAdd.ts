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
} from "@csm/constants/AppInterfaces.ts";
import { Status, UserTab } from "@csm/constants/AppEnums.ts";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { RoleDataType, UserDataType } from "@csm/types/UserApp.ts";
import { USER } from "@csm/constants/AppConstant.ts";
import dayjs from "dayjs";

interface formData {
  roles?: RoleAssign[];
  customers?: Customer;
  categories?: CategoryAssign[];
  userInfo: {
    surname: string;
    name: string;
    user_name: string;
    telephone_number: string;
    password: string;
    passwordConfirm: string;
    status: string;
    is_force_password_change?: boolean;
  };
  moreInfo?: {
    email?: string;
    sex?: string;
    date_of_birth?: string;
    website?: string;
    note?: string;
  };
  notify?: {
    receiveOrderNotify?: boolean;
    receiveCampaignNotify?: boolean;
    receivePointNotify?: boolean;
    receiveRankingNotify?: boolean;
  };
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
      userInfo: {
        surname: "",
        name: "",
        user_name: "",
        telephone_number: "",
        password: "",
        passwordConfirm: "",
        status: Status.active,
        is_force_password_change: true,
      },
      moreInfo: {
        email: "",
        sex: "",
        date_of_birth: null,
        website: "",
        note: "",
      },
      notify: {
        receiveOrderNotify: false,
        receiveCampaignNotify: false,
        receivePointNotify: false,
        receiveRankingNotify: false,
      },
    },
  });
  const [customers, setCustomers] = useState<Customer[]>([]);

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (data: formData) => {
    console.log(methods.formState.errors, methods.formState.isValid);
    try {
      await postDataApi("/users", infoViewActionsContext, {
        ...data.userInfo,
        ...data.moreInfo,
        customers: { id: data.customers?.value ?? null },
        role: data.roles.filter((item) => item.isAssigned) ?? [],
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
      password: "",
      passwordConfirm: "",
      status: (userRes?.data?.status as Status) ?? Status.active,
      is_force_password_change: userRes?.data?.is_force_password_change ?? true,
    });
    methods.setValue("moreInfo", {
      email: userRes?.data?.email ?? "",
      sex: userRes?.data?.sex ?? "",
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
    console.log("=>(useUserAdd.ts:145) userRes", userRes.data);
  };

  useEffect(() => {
    if (value === UserTab.RoleAssign) getRoleData();
    if (value === UserTab.CustomerCategoryAssign) getCustomers();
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
    setValue,
    handleBack,
    onSubmit,
  };
};
