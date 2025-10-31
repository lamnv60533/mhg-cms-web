import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import { getDataApi } from "@crema/hooks/APIHooks.tsx";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { Status } from "@csm/constants/AppEnums.ts";
import { BaseListResponse, SubCategory } from "@csm/constants/AppInterfaces.ts";
import { NotificationHistoryItem, UserDataType } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { useEffect } from "react";
import { joinStringOrArray } from "../../../utils/helper";

export const useNotifyHistory = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data,
    total: notifyCount,
    page
  } = useCommonGetList<NotificationHistoryItem, NotificationHistoryItem>({
    url: "/notification-history",
    permittedRole,
    mapData: (item) => ({
      order: 0,
      title: JSON.parse(item.content)?.title,
      summary_content: JSON.parse(item.content)?.body,
      sub_categories: item.notificationMaster
        ?.map((item) =>
          (item.sub_categories as SubCategory[])
            ?.map((subItem) => subItem.name)
            .join(", ")
        )
        .join(", "),
      province: joinStringOrArray(item.location?.province),
      district: joinStringOrArray(item.location?.district),
      ward: joinStringOrArray(item.location?.ward),
      timeSend: getFormattedDate(
        item?.start_date as string,
        "hh:mm A DD/MM/YYYY"
      ),
      status: item.status,
      failed_reason: item.failed_reason
        ? JSON.parse(item.failed_reason)?.message
        : "",
      user: (item?.user as UserDataType[])
        ?.map((userItem) => userItem.name)
        ?.join(", ")
    })
  });
  const infoViewActionsContext = useInfoViewActionsContext();
  const notifications = useSignal<NotificationHistoryItem[]>([]);
  const startDate = useSignal<string>();
  const endDate = useSignal<string>();
  const type = useSignal<Status>();

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  const handleFilterData = async () => {
    const res = await getDataApi<BaseListResponse<NotificationHistoryItem>>(
      "/notification-history",
      infoViewActionsContext,
      {
        status: type.value,
        start_date: startDate.value ?? undefined,
        end_date: endDate.value ?? undefined
      }
    );
    notifications.value = res.data.items.map((item, index) => ({
      order: index + 1,
      title: JSON.parse(item.content)?.title,
      summary_content: JSON.parse(item.content)?.body,
      sub_categories: item.notificationMaster
        ?.map((item) =>
          (item.sub_categories as SubCategory[])
            ?.map((subItem) => subItem.name)
            ?.join(", ")
        )
        ?.join(", "),
      province: joinStringOrArray(item.location?.province),
      district: joinStringOrArray(item.location?.district),
      ward: joinStringOrArray(item.location?.ward),
      timeSend: getFormattedDate(
        item?.start_date as string,
        "hh:mm A DD/MM/YYYY"
      ),
      status: item.status,
      failed_reason: item.failed_reason
        ? JSON.parse(item.failed_reason)?.message
        : "",
      user: (item?.user as UserDataType[])
        ?.map((userItem) => userItem.name)
        ?.join(", ")
    }));
  };

  useEffect(() => {
    notifications.value = data.map((item, index) => ({
      ...item,
      order: index + 1
    }));
  }, [data]);

  return {
    loading,
    notifications,
    notifyCount,
    page,
    startDate,
    endDate,
    type,
    handleFilterData,
    onPageChange
  };
};
