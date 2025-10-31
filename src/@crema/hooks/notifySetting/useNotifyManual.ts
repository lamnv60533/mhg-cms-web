import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { NotifyDataType, NotifyDataTypeInterface } from "@csm/types/UserApp.ts";
import dayjs from "dayjs";
import { joinStringOrArray } from "../../../utils/helper";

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
    handleUpdateStatus,
    handleSearch
  } = useCommonGetList<NotifyDataType, NotifyDataTypeInterface>({
    url: "/notification-master",
    mapData: (item) => {
      return {
        id: item.id,
        title: item.title,
        content: item.summary_content,
        sub_categories: item.sub_categories
          ?.map((item) => item.name)
          .join(", "),
        province: joinStringOrArray(item.location?.province),
        timeSend: item?.start_date.map(
          (item) =>
            `${dayjs(item).format("hh:mm A")} ${dayjs(item).format("DD/MM/YYYY")}\n`
        ),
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
    handleUpdateStatus,
    handleSearch
  };
};
