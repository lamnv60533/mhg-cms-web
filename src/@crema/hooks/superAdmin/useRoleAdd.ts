import { useEffect } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { RoleDataTypeInterface, RoleList } from "@csm/types/UserApp.ts";
import { postDataApi, getDataApi } from "@crema/hooks/APIHooks.tsx";
import { ROLE } from "@csm/constants/AppConstant.ts";
import { BaseResponse } from "@csm/constants/AppInterfaces.ts";
import { useSignal } from "@preact/signals-react";

export const useRoleAdd = (isEdit: boolean) => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { item }: { item: RoleDataTypeInterface } = location.state ?? {};
  console.log("=>(useRoleAdd.ts:19) item", item);
  const loading = useSignal<boolean>(false);

  const methods = useForm({
    defaultValues: {
      dashboard: isEdit
        ? [
            {
              path: item.name,
              name: "",
              permission: {
                read: item.role_list?.permission?.read,
                write: item.role_list?.permission?.write,
                export: item.role_list?.permission?.export
              }
            }
          ]
        : []
    }
  });

  const onSearchCustomer = (e: any) => {};

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async ({ dashboard }: { dashboard: RoleList[] }) => {
    const promises = [];

    dashboard.forEach((dashboardItem) => {
      const _item = {
        id: isEdit ? item.id : null,
        name: dashboardItem?.path,
        role_list: methods
          .getValues()
          .dashboard.find((dashboardItem) => dashboardItem.path === item.name),
        created_at: new Date().toJSON()
      };
      promises.push(postDataApi("role", infoViewActionsContext, _item));
    });
    await Promise.allSettled(promises);
    navigate(ROLE);
  };

  useEffect(() => {
    if (isEdit) return;
    // Call API get Role list
    loading.value = true;
    getDataApi<BaseResponse<RoleList[]>>(
      "role/config",
      infoViewActionsContext,
      {}
    )
      .then((res) => {
        methods.setValue("dashboard", res.data);
        loading.value = false;
      })
      .catch(() => {
        loading.value = false;
      });
  }, []);

  return {
    methods,
    matches,
    loading,
    onSearchCustomer,
    handleBack,
    onSubmit
  };
};
