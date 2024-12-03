import useCommonGetList from "@crema/hooks/useCommonGetList";
import { RankingClassifyRequest, RankingClassifyTable } from "@csm/types/Ranking";

export const useRankingClassify = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { data: rankingData, ...props } = useCommonGetList<RankingClassifyRequest, RankingClassifyTable>({
    url: "/ranking",
    mapData: (item) => {
      return {
        id: item?.id || "",
        name: item?.name || "",
        desc: item?.descriptions || "",
        revenueFrom: item?.revenue_from || "",
        revenueTo: item?.revenue_to || "",
        discount: item?.discount || "",
        relagatedRevenue: item?.relagated_revenue || 0,
        status: item?.status,
        rankingRule: item?.ranking_rule?.id
      };
    },
    permittedRole
  });

  return {
    data: rankingData,
    ...props
  };
};
