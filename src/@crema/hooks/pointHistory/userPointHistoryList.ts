import { accumulationMethodMap, PointHistoryDataType } from "@csm/types/PointHistory";
import useCommonGetList from "../useCommonGetList";
import { getFormattedDate } from "@crema/helpers/DateHelper";

export const usePointHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: pointHistories,
    total: pointHistoriesCount,
    page,
    setQueryParams
  } = useCommonGetList<any, PointHistoryDataType>({
    url: "/points-histories",
    mapData: (item) => ({
      accumulationType: accumulationMethodMap[item.accumulation_method],
      documentNumber: item.id,
      recognitionDate: getFormattedDate(item.created_at, "DD/MM/YYYY"),
      subIndustry: item.campains?.[0]?.subCategory?.[0]?.name || "Gà Trái Đất",
      customerCode: item.customer_id,
      customerName: item.customer_id,
      convertedValue: (item.amount * 1000).formatWithCommas(),
      convertedPoints: item.amount,
      recognizedValue: (item.amount * 1000).formatWithCommas(),
      recognizedPoints: item.amount
    }),
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    pointHistories,
    pointHistoriesCount,
    page,
    onPageChange,
    setQueryParams
  };
};
