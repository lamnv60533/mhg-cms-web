import { useEffect, useState } from "react";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import { RoleDataType, RoleDataTypeInterface } from "@csm/types/UserApp.ts";

export const useRoleList = () => {
  const {
    loading,
    data: roles,
    total: roleCount,
    page,
    category,
    handleRemove,
    handleSearch,
  } = useCommonGetList<RoleDataType, RoleDataTypeInterface>({
    url: "/role",
    mapData: (item) => {
      return {
        roleName: item.name,
        roleDescription: item.description,
        creator: item.created_by,
        creationDate: getFormattedDate(item.created_at, "DD/MM/YYYY"),
      };
    },
  });

  // const [page, setPage] = useState(0);
  const [search, setSearchQuery] = useState("");
  const onPageChange = (event: any, value: number) => {
    // setPage(value);
  };

  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value);
    console.log("onSearchCustomer: ", e.target.value);
    // setPage(0);
  };

  useEffect(() => {
    // setQueryParams({ search, page });
  }, [search, page]);

  return {
    roles,
    roleCount,
    page,
    loading,
    onPageChange,
    onSearchCustomer,
  };
};
