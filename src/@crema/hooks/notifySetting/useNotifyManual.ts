import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { NotifyDataType, NotifyDataTypeInterface } from "@csm/types/UserApp.ts";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import { isNull } from "lodash";

export const useNotifyManual = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: notifications,
    total: notifyCount,
    page,
    rawData,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<NotifyDataType, NotifyDataTypeInterface>({
    url: "/notification-master",
    mapData: (item) => {
      return {
        id: item.id,
        title: item.title,
        content: item.content,
        sub_categories: item.sub_categories
          ?.map((item) => item.name)
          .join(", "),
        province: item.location?.province?.join(", "),
        district: item.location?.district?.join(", "),
        ward: item.location?.ward?.join(", "),
        timeSend: `${isNull(item.start_date) ? "" : `${item.start_time} ${getFormattedDate(item.start_date, "DD/MM/YYYY")}`}\n${isNull(item.end_date) ? "" : `${item.end_time} ${getFormattedDate(item.end_date, "DD/MM/YYYY")}`}`,
        status: item.status
      };
    },
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    notifications,
    notifyCount,
    page,
    rawData,
    onPageChange,
    handleRemove,
    handleUpdateStatus
  };
};
