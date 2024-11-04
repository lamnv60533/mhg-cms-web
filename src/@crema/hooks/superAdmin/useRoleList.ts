import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { RoleDataType, RoleDataTypeInterface } from "@csm/types/UserApp.ts";

export const useRoleList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: roles,
    total: roleCount,
    page,
    rawData,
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
    },
    permittedRole
  });

  const onPageChange = (_, value: number) => {
    page.value = value;
  };

  return {
    roles,
    roleCount,
    page,
    loading,
    rawData,
    handleRemove,
    handleSearch,
    onPageChange
  };
};
