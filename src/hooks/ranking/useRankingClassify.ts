import useCommonGetList from "@crema/hooks/useCommonGetList";

export const useRankingClassify = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { data: rankingData, ...props } = useCommonGetList<any>({
    url: "/ranking",
    mapData: (item) => {
      return {
        id: item.id || "",
        name: item.name,
        desc: item.descriptions || "",
        revenueFrom: item.revenue_from || "",
        revenueTo: item.revenue_to || "",
        discount: item.discount || "",
        relagatedRevenue: item.relagated_revenue || "",
        createdAt: item.created_at || "",
        updateAt: item.updated_at || "",
        status: item.status
      };
    },
    permittedRole
  });

  return {
    data: rankingData,
    ...props
  };
};
