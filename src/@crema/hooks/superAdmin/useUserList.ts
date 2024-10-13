import { useGetDataApi } from "@crema/hooks/APIHooks.tsx";
import { useEffect, useState } from "react";
import { UserDataType } from "@csm/types/admin/UserApp.ts";

type UserType = {
  userCount: number;
  users: UserDataType[];
};

export const useUserList = () => {
  const [
    {
      apiData: { users, userCount },
    },
    { setQueryParams },
  ] = useGetDataApi<UserType>(
    "/api/admin/users",
    {
      users: [],
      userCount: 0,
    } as UserType,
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
    users,
    userCount,
    page,
    onPageChange,
    onSearchCustomer,
  };
};
