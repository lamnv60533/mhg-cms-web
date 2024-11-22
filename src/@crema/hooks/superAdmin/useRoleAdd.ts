import { useEffect, useCallback } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { RoleList, RoleDataType } from "@csm/types/UserApp.ts";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { BaseResponse } from "@csm/constants/AppInterfaces.ts";
import { useSignal } from "@preact/signals-react";
import { debounce, isEmpty } from "lodash";
import userInfo from "@crema/components/AppLayout/components/UserInfo";
import { ROLE } from "@csm/constants/AppConstant.ts";
import { ScreenNameMap } from "@csm/constants/AppEnums.ts";
import { useIntl } from "react-intl";

export const useRoleAdd = (isEdit: boolean) => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const { messages } = useIntl();
  const navigate = useNavigate();
  const infoViewActionsContext = useInfoViewActionsContext();
  const loading = useSignal<boolean>(false);
  const location = useLocation();
  const { item }: { item: RoleDataType } = location?.state ?? {};
  const rawRoleList = useSignal<RoleList[]>(isEdit ? item.role_list : []);

  const methods = useForm({
    defaultValues: {
      name: isEdit ? item.name : "",
      description: isEdit ? item.description : "",
      role_list: isEdit ? item.role_list : []
    }
  });
  const roleList = methods.watch("role_list");

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (data: RoleDataType) => {
    const roleList =
      rawRoleList.value.length > data.role_list.length
        ? rawRoleList.value
        : data.role_list;

    data = {
      ...data,
      id: isEdit ? item.id : undefined,
      created_at: new Date().toJSON(),
      created_by: userInfo.displayName,
      role_list: roleList.map((item) => {
        const roleItem = data.role_list.find(
          (roleItem) => roleItem.path === item.path
        );

        return {
          path: item?.path,
          permission: {
            read: roleItem ? roleItem.permission.read : item.permission.read,
            write: roleItem ? roleItem.permission.write : item.permission.write,
            delete: roleItem
              ? roleItem.permission.delete
              : item.permission.delete,
            export: roleItem
              ? roleItem.permission.export
              : item.permission.export
          }
        };
      })
    };
    await postDataApi("role", infoViewActionsContext, data);
    navigate(ROLE);
  };

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        const roleFilter = rawRoleList.value.filter(
          (item) =>
            isEmpty(value) ||
            (!isEmpty(value) &&
              messages[ScreenNameMap[item.path]].toString().includes(value))
        );
        methods.setValue("role_list", roleFilter);
      },
      200,
      { leading: true }
    ),
    []
  );

  useEffect(() => {
    rawRoleList.value = rawRoleList.value.map((item) => {
      const roleItem = roleList.find((roleItem) => roleItem.path === item.path);

      return {
        ...item,
        permission: {
          read: roleItem ? roleItem.permission.read : item.permission.read,
          write: roleItem ? roleItem.permission.write : item.permission.write,
          delete: roleItem
            ? roleItem.permission.delete
            : item.permission.delete,
          export: roleItem ? roleItem.permission.export : item.permission.export
        }
      };
    });
  }, [JSON.stringify(roleList)]);

  useEffect(() => {
    if (isEdit) return;

    loading.value = true;
    getDataApi<BaseResponse<RoleList[]>>(
      "role/config",
      infoViewActionsContext,
      {}
    )
      .then(async (res) => {
        methods.setValue("role_list", res.data);
        rawRoleList.value = res.data;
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
    handleSearch,
    handleBack,
    onSubmit
  };
};
