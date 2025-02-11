import useCommonGetList from "@crema/hooks/useCommonGetList";
import {
  RankingClassifyRequest,
  RankingClassifyTable
} from "@csm/types/Ranking";

export const useRankingClassify = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { data: rankingData, ...props } = useCommonGetList<
    RankingClassifyRequest,
    RankingClassifyTable
  >({
    url: "/ranking",
    mapData: (item) => {
      return {
        id: item?.id || "",
        name: item?.name || "",
        desc: item?.descriptions || "",
        revenueFrom: Number(item?.revenue_from)?.formatWithCommas(),
        revenueTo: Number(item?.revenue_to)?.formatWithCommas(),
        point_amount: Number(item?.point_amount)?.formatWithCommas(),
        price: Number(item?.price)?.formatWithCommas(),
        status: item?.status,
        rankingRule: item?.ranking_rule?.id,
        up_ranked_point: Number(item?.up_ranked_point)?.formatWithCommas()
      };
    },
    permittedRole
  });

  return {
    data: rankingData,
    ...props
  };
};
