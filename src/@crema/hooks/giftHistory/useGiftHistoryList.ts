import {
  FAKE_GIFT_HISTORY_DATA,
  GiftHistoryDataType
} from "@csm/types/GiftHistory";
import { useSignal } from "@preact/signals-react";
import { useEffect, useState } from "react";

export const useGiftHistoryList = ({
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
  const [giftHistories, setGiftHistories] = useState<GiftHistoryDataType[]>([]);
  const [giftHistoriesCount, setGiftHistoriesCount] = useState(0);
  const page = useSignal(0);

  useEffect(() => {
    setTimeout(() => {
      setGiftHistories(FAKE_GIFT_HISTORY_DATA);
      setGiftHistoriesCount(FAKE_GIFT_HISTORY_DATA.length);
      setLoading(false);
    }, 1000);
  }, []);

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    giftHistories,
    giftHistoriesCount,
    page,
    onPageChange
  };
};
