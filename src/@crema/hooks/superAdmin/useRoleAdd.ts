import { useGetDataApi } from "@crema/hooks/APIHooks.tsx";
import { useEffect, useState } from "react";
import { AddFunctionDataType } from "@csm/types/admin/UserApp.ts";
import { useMediaQuery, useTheme } from "@mui/material";

type AddType = {
  screenCount: number;
  screenDataList: AddFunctionDataType[];
};

export const useRoleAdd = () => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const [
    {
      apiData: { screenCount, screenDataList },
    },
    { setQueryParams },
  ] = useGetDataApi<AddType>(
    "/api/admin/addFunction",
    {
      screenCount: 0,
      screenDataList: [],
    } as AddType,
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
    screenCount,
    screenDataList,
    page,
    matches,
    onPageChange,
    onSearchCustomer,
  };
};
