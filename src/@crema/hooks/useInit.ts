import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { BaseListResponse } from "@csm/constants/AppInterfaces";
import { UserDataType } from "@csm/types/UserApp";
import { signal } from "@preact/signals-react";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getDataApi } from "./APIHooks";

export interface SubCategory {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
}

export interface Category {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
  sub_category: SubCategory[];
}

export const subCategories = signal<SubCategory[]>([]);
export const categories = signal<Category[]>([]);
export const userInformation = signal<UserDataType>();
const useInitMasterData = () => {
  const navigate = useNavigate();
  const infoViewActionsContext = useInfoViewActionsContext();
  const afterLoginProcess = useCallback(async (payload?: { email: string }) => {
    try {
      const email = payload?.email ?? localStorage.getItem("email");
      if (!email) return {};
      const getSubCategory = getDataApi<BaseListResponse<SubCategory>>(
        "/sub-category",
        infoViewActionsContext,
        {},
        true
      );
      const getCategory = getDataApi<BaseListResponse<Category>>(
        "/category",
        infoViewActionsContext,
        {},
        true
      );
      const getUserInformation = getDataApi<BaseListResponse<UserDataType>>(
        "/users",
        infoViewActionsContext,
        {
          email: payload?.email.includes("@") ? payload?.email : undefined,
          telephone_number: payload?.email.includes("@")
            ? undefined
            : payload?.email
        },
        true
      );

      const subCategoriesRes = await getSubCategory;
      const categoriesRes = await getCategory;
      const userInformationRes = await getUserInformation;

      subCategories.value = subCategoriesRes.data.items;
      categories.value = categoriesRes.data.items;
      userInformation.value = userInformationRes.data?.items?.[0];

      return {
        userInfo: userInformation.value
      };
    } catch (error) {
      return {};
    }
  }, []);
  return { afterLoginProcess };
};

export default useInitMasterData;
