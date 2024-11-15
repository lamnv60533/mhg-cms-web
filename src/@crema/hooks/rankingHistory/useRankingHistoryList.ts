import {
    FAKE_RANKING_HISTORY_DATA,
    RankingHistoryDataType
  } from "@csm/types/RankingHistory";
import { useSignal } from "@preact/signals-react";
  import { useEffect, useState } from "react";

export const useRankingHistoryList = ({
    permittedRole
  }: {
    permittedRole?: string[] | string;
  } = {}) => {
    // const {
    //   loading,
    //   data: rankingHistories,
    //   total: rankingHistoriesCount,
    //   page
    // } = useCommonGetList<RankingHistoryDataType>({
    //   url: "/ranking-histories",
    //   mapData: (item) => ({
    //     }))
    //   }),
    //   permittedRole
    // });
    const [loading, setLoading] = useState(true);
    const [rankingHistories, setRankingHistories] = useState<RankingHistoryDataType[]>([]);
    const [rankingHistoriesCount, setRankingHistoriesCount] = useState(0);
    const page = useSignal(0);
  
    useEffect(() => {
      setTimeout(() => {
        setRankingHistories(FAKE_RANKING_HISTORY_DATA);
        setRankingHistoriesCount(FAKE_RANKING_HISTORY_DATA.length);
        setLoading(false);
      }, 1000);
    }, []);
  
    const onPageChange = (event: any, value: number) => {
      page.value = value;
    };
  
    return {
      loading,
      rankingHistories,
      rankingHistoriesCount,
      page,
      onPageChange
    };
  };