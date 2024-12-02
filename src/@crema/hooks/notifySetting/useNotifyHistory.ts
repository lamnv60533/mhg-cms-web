import { useEffect } from "react";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { NotifyDataType, NotificationHistoryItem } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { SubCategory } from "@csm/constants/AppInterfaces.ts";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";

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
  } = useCommonGetList<NotifyDataType, NotifyDataType>({
    url: "/notification-master",
    additionalParams: {
      "include-history": true
    },
    permittedRole
  });

  const notifications = useSignal<NotificationHistoryItem[]>([]);

  useEffect(() => {
    notifications.value = data
      .flatMap((item) =>
        item.notification_history.map((child) => ({
          ...item,
          ...child
        }))
      )
      .map((item, index) => ({
        order: index + 1,
        title: item.title,
        summary_content: item.summary_content,
        sub_categories: (item.sub_categories as SubCategory[])
          ?.map((item) => item.name)
          .join(", "),
        province: item.location?.province?.join(", "),
        district: item.location?.district?.join(", "),
        ward: item.location?.ward?.join(", "),
        timeSend: getFormattedDate(
          item?.start_date as string,
          "hh:mm A DD/MM/YYYY"
        ),
        status: item.status,
        failed_reason: item.failed_reason
          ? JSON.parse(item.failed_reason)?.message
          : ""
      }));
  }, [data]);

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    notifications,
    notifyCount,
    page,
    onPageChange
  };
};
