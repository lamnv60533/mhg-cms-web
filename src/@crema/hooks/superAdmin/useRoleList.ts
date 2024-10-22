import { useEffect, useState } from "react";
import {
  RoleDataType,
  RoleDataTypeInterface,
} from "@csm/types/admin/UserApp.ts";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";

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
        roleDescription: item.roleDescription,
        creator: item.creator,
        creationDate: item.creationDate,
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
