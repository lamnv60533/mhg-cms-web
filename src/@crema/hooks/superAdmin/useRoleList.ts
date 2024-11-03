import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import { RoleDataType, RoleDataTypeInterface } from "@csm/types/UserApp.ts";

export const useRoleList = () => {
  const {
    loading,
    data: roles,
    total: roleCount,
    rawData,
    page,
    handleRemove,
    handleSearch
  } = useCommonGetList<RoleDataType, RoleDataTypeInterface>({
    url: "/role",
    mapData: (item) => {
      return {
        id: item.id,
        roleName: item.name,
        roleDescription: item.description,
        creator: item.created_by,
        creationDate: getFormattedDate(item.created_at, "DD/MM/YYYY")
      };
    }
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    roles,
    roleCount,
    page,
    loading,
    handleRemove,
    handleSearch,
    rawData,
    onPageChange
  };
};
