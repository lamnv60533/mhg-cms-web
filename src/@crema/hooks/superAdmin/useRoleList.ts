import { useGetDataApi } from "@crema/hooks/APIHooks.tsx";
import { useEffect, useState } from "react";
import { RoleDataType } from "@csm/types/admin/UserApp.ts";

export type RoleType = {
  roleCount: number;
  roles: RoleDataType[];
};
export const useRoleList = () => {
  const [
    {
      apiData: { roles, roleCount },
    },
    { setQueryParams },
  ] = useGetDataApi<RoleType>(
    "/api/admin/roles",
    {
      roles: [],
      roleCount: 0,
    } as RoleType,
    {},
    false,
  );

  const [page, setPage] = useState(0);
  const [search, setSearchQuery] = useState("");
  const onPageChange = (event: any, value: number) => {
    setPage(value);
  };

  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value);
    console.log("onSearchCustomer: ", e.target.value);
    setPage(0);
  };

  useEffect(() => {
    setQueryParams({ search, page });
  }, [search, page]);

  return {
    roles,
    roleCount,
    page,
    onPageChange,
    onSearchCustomer,
  };
};
