import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import { CUSTOMER_USER, FRANCHISE_USER } from "@csm/constants/AppConstant.ts";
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
import { RankingClassifyType } from "@csm/types/Ranking";
import {
  RoleDataType,
  UserDataType,
  UserInfoType
} from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { useEffect } from "react";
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

export const useCustomerUserAdd = (isEdit: boolean) => {
  const { updateUserInfo } = useJWTAuthActions();
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { state }: { state: { item: UserDataType } } = location;
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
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
          : true,
        ranking: isEdit ? state?.item?.ranking_id : undefined
      } as UserInfoType,
      moreInfo: {
        email: isEdit ? state?.item?.email : "",
        sex: isEdit ? state?.item?.sex : "",
        date_of_birth: isEdit ? state?.item?.date_of_birth : null,
        website: isEdit ? state?.item?.website : "",
        note: isEdit ? state?.item?.note : ""
      }
    }
  });
  const customers = useSignal<Customer[]>([]);
  const subCategories = useSignal<CategoryAssign[]>([]);
  const rankingList = useSignal<RankingClassifyType[]>([]);

  const imageFile = useSignal<Blob>();
  const loading = useSignal<boolean>(false);
  const { user } = useAuthUser();

  const handleBack = () => {
    navigate(-1);
  };

  const onChanged = async (file: Blob) => {
    if (!file) return;
    imageFile.value = file;
  };

  const onSubmit = async (data: formData) => {
    try {
      const roleRes = await getDataApi<BaseListResponse<RoleDataType>>(
        "/role",
        infoViewActionsContext
      );
      const role = roleRes.data?.items
        ?.filter((item) => item.name === FRANCHISE_USER)
        ?.map((item) => ({
          id: item.id,
          role: item.name,
          description: item.description,
          isAssigned: true
        }));
      const customerId = data.customers?.value;
      if (imageFile.value) {
        const imageRes = (await handleUploadImage(
          imageFile.value,
          infoViewActionsContext
        )) as BaseResponse<{
          url: string;
        }>;
        methods.setValue(
          "avatar",
          imageRes?.data?.url ??
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s"
        );
      }

      const result = await postDataApi<BaseResponse<UserDataType>>(
        "/users",
        infoViewActionsContext,
        {
          id: isEdit ? state?.item.id : null,
          ...data.userInfo,
          ...data.moreInfo,
          notification_user_config: [],
          created_at: new Date().toJSON(),
          avatar: methods.getValues().avatar,
          customer: customerId ? { id: customerId } : null,
          subCategories: methods
            .getValues()
            .categories.map((item) => ({ id: item.value })),
          role: role.length ? role : undefined,
          created_by: user?.displayName ?? ""
        }
      );
      updateUserInfo(result.data);
      navigate(CUSTOMER_USER);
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
          infoViewActionsContext,
          {
            without_user: true
          }
        ),
        getDataApi<BaseListResponse<subCategories>>(
          "sub-category",
          infoViewActionsContext
        ),
        getDataApi<BaseListResponse<RankingClassifyType>>(
          "/ranking",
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
      customers.value = res[0].data.items.map((item) => {
        return {
          label: `${item.account_number} - ${item.account_name}`,
          value: item.id
        };
      });
      rankingList.value = (res[2]?.data?.items ?? []) as RankingClassifyType[];
      if (
        state?.item?.customer?.id &&
        !customers.value.some(
          (item) => item?.value === state?.item?.customer?.id
        )
      ) {
        customers.value.unshift({
          label: `${state.item?.customer?.account_number} - ${state?.item?.customer?.account_name}`,
          value: state?.item?.customer?.id
        });
      }
      if (!methods.getValues("userInfo.ranking")) {
        methods.setValue("userInfo.ranking", rankingList.value[0].id);
      }
      methods.setValue(
        "categories",
        !isEdit
          ? methods?.getValues("categories")
          : state?.item?.subCategories.map((item) => {
              return subCategories.value.find(
                (subItem) => subItem.value === item.id
              );
            })
      );
    } catch (error) {
      console.log(error);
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
    rankingList,
    onChanged,
    handleBack,
    onSubmit
  };
};
