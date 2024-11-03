import { useEffect, useCallback } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { RoleDataTypeInterface, RoleList } from "@csm/types/UserApp.ts";
import { postDataApi, getDataApi } from "@crema/hooks/APIHooks.tsx";
import {
  BaseResponse,
  BaseListResponse
} from "@csm/constants/AppInterfaces.ts";
import { useSignal } from "@preact/signals-react";
import { ROLE } from "@csm/constants/AppConstant.ts";
import userInfo from "@crema/components/AppLayout/components/UserInfo";
import { debounce } from "lodash";

export const useRoleAdd = (isEdit: boolean) => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();
  const infoViewActionsContext = useInfoViewActionsContext();
  const loading = useSignal<boolean>(false);

  const methods = useForm({
    defaultValues: {
      dashboard: []
    }
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async ({ dashboard }: { dashboard: RoleList[] }) => {
    const promises = [];

    dashboard.forEach((dashboardItem) => {
      const _item = {
        id: isEdit ? dashboardItem.id : null,
        path: dashboardItem?.path,
        name: dashboardItem?.name ?? dashboardItem.path,
        description: dashboardItem?.description,
        role_list: methods
          .getValues()
          .dashboard.find((item) => dashboardItem.path === item.path),
        created_at: new Date().toJSON(),
        created_by: userInfo.displayName
      };
      promises.push(postDataApi("role", infoViewActionsContext, _item));
    });
    await Promise.allSettled(promises);
    navigate(ROLE);
  };

  const getRoleList = async () => {
    loading.value = true;
    if (isEdit) {
      try {
        const userRoleRes = await getDataApi<
          BaseListResponse<RoleDataTypeInterface>
        >("role?page=1&perPage=999", infoViewActionsContext, {});
        methods.setValue(
          "dashboard",
          userRoleRes.data.items.map((item) => ({
            id: item?.id,
            path: item.role_list.path,
            name: item.name,
            description: item?.description,
            permission: {
              read: item.role_list?.permission?.read,
              write: item.role_list?.permission?.write,
              export: item.role_list?.permission?.export
            }
          }))
        );
        loading.value = false;
      } catch (error) {
        loading.value = false;
      }
    } else {
      getDataApi<BaseResponse<RoleList[]>>(
        "role/config",
        infoViewActionsContext,
        {}
      )
        .then(async (res) => {
          methods.setValue("dashboard", res.data);

          loading.value = false;
        })
        .catch(() => {
          loading.value = false;
        });
    }
  };

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        const userRoleRes = await getDataApi<
          BaseListResponse<RoleDataTypeInterface>
        >(`role?page=1&perPage=999&name=${value}`, infoViewActionsContext, {});
        methods.setValue(
          "dashboard",
          userRoleRes.data.items.map((item) => ({
            id: item?.id,
            path: item.role_list.path,
            name: item.name,
            description: item?.description,
            permission: {
              read: item.role_list?.permission?.read,
              write: item.role_list?.permission?.write,
              export: item.role_list?.permission?.export
            }
          }))
        );
      },
      200,
      { leading: true }
    ),
    []
  );

  useEffect(() => {
    getRoleList();
  }, []);

  return {
    methods,
    matches,
    loading,
    handleSearch,
    handleBack,
    onSubmit
  };
};
