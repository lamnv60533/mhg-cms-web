import { FAKE_POINT_HISTORY_DATA, PointHistoryDataType } from "@csm/types/PointHistory";
import { useSignal } from "@preact/signals-react";
import { useEffect, useState } from "react";

export const usePointHistoryList = ({
    permittedRole
  }: {
    permittedRole?: string[] | string;
  } = {}) => {

    // const {
    //   loading,
    //   data: pointHistories,
    //   total: pointHistoriesCount,
    //   page
    // } = useCommonGetList<PointHistoryDataType>({
    //   url: "/point-histories",
    //   mapData: (item) => ({
    //     }))
    //   }),
    //   permittedRole
    // });

    const [loading, setLoading] = useState(true);
    const [pointHistories, setPointHistories] = useState<PointHistoryDataType[]>([]);
    const [pointHistoriesCount, setPointHistoriesCount] = useState(0);
    const page = useSignal(0);
  
    useEffect(() => {
      setTimeout(() => {
        setPointHistories(FAKE_POINT_HISTORY_DATA);
        setPointHistoriesCount(FAKE_POINT_HISTORY_DATA.length);
        setLoading(false);
      }, 1000);
    }, []);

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
