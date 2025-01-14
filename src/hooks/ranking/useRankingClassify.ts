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
        revenueFrom: item?.revenue_from.formatWithCommas(),
        revenueTo: item?.revenue_to.formatWithCommas(),
        discount: item?.discount.formatWithCommas(),
        point_multiplier: item?.point_multiplier.formatWithCommas(),
        status: item?.status,
        rankingRule: item?.ranking_rule?.id,
        up_ranked_point: item?.up_ranked_point.formatWithCommas()
      };
    },
    permittedRole
  });

  return {
    data: rankingData,
    ...props
  };
};
