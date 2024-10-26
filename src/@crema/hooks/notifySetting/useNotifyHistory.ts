import { useGetDataApi } from "@crema/hooks/APIHooks.tsx";
import { useEffect, useState } from "react";
import { NotifyHistoryDataType } from "@csm/types/NotifySetting.ts";

type NotifyType = {
  notifyCount: number;
  notifies: NotifyHistoryDataType[];
};

export const useNotifyHistory = () => {
  const [
    {
      apiData: { notifies, notifyCount },
    },
    { setQueryParams },
  ] = useGetDataApi<NotifyType>(
    "/api/notify/history",
    {
      notifies: [],
      notifyCount: 0,
    } as NotifyType,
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
    notifies,
    notifyCount,
    page,
    onPageChange,
    onSearchCustomer,
  };
};
