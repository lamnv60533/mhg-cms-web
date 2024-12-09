import { getFormattedDate } from "@crema/helpers/DateHelper";
import { rankingStatusOption } from "@csm/types/RankingHistory";
import { useSignal } from "@preact/signals-react";
import dayjs from "dayjs";
import useCommonGetList from "../useCommonGetList";

export const useRankingHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const queryParams = useSignal<{
    status: string[] | null;
    ranking_type: [] | null;
    from_date: string | null;
    to_date: string | null;
  }>({
    status: [rankingStatusOption[0].value],
    ranking_type: null,
    from_date: null,
    to_date: null
  });
  const {
    loading,
    data: rankingHistories,
    total: rankingHistoriesCount,
    page
  } = useCommonGetList<any>({
    url: "/ranking-histories",
    additionalParams: {
      ...queryParams.value
    },
    mapData: (item) => ({
      serialNumber: "",
      customerCode: item?.customer_number || "",
      customerName: item?.customer_name || "",
      rankingType: item?.ranking_name || "",
      salesCalculation: parseFloat(item?.revenue).formatWithCommas() || "",
      discountPercentage: item?.discount,
      recognitionDate: getFormattedDate(item?.created_at, "DD/MM/YYYY") || "",
      salesAtRecognition:
        parseFloat(item?.available_revenue).formatWithCommas() || "",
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
    queryParams
  };
};
