import useCommonGetList from "../useCommonGetList";

export const usePointHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: pointHistories,
    total: pointHistoriesCount,
    page
  } = useCommonGetList<any>({
    url: "/point-histories",
    mapData: (item) => ({
      accumulationType: item.id,
      documentNumber: item.id,
      recognitionDate: item.id,
      subIndustry: item.id,
      customerCode: item.id,
      customerName: item.id,
      convertedValue: item.id,
      convertedPoints: item.id,
      recognizedValue: item.id,
      recognizedPoints: item.id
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
    onPageChange
  };
};
