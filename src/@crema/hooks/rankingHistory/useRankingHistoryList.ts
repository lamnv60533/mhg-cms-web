import { getFormattedDate } from "@crema/helpers/DateHelper";
import dayjs from "dayjs";
import useCommonGetList from "../useCommonGetList";

export const useRankingHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: rankingHistories,
    total: rankingHistoriesCount,
    setQueryParams,
    page
  } = useCommonGetList<any>({
    url: "/ranking-histories",
    mapData: (item) => ({
      serialNumber: "",
      customerCode: item?.customer_number || "",
      customerName: item?.customer_name || "",
      rankingType: item?.ranking_name || "",
      salesCalculation: item?.revenue || "",
      discountPercentage: item?.discount,
      recognitionDate: getFormattedDate(item?.created_at, "DD/MM/YYYY") || "",
      salesAtRecognition: item?.available_revenue || "",
      lastOrderDate: getFormattedDate(item?.last_order_at, "DD/MM/YYYY") || "",
      downgradeMonths: item?.duration_in_months || "",
      downgradeTime:
        getFormattedDate(
          dayjs(item?.last_order_at)
            .add(item?.duration_in_months || 0, "day")
            .toISOString(),
          "DD/MM/YYYY"
        ) || "",
      downgradeReason: item?.reason || "",
      status: item?.status || ""
    }),
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    rankingHistories,
    rankingHistoriesCount,
    page,
    onPageChange,
    setQueryParams
  };
};
