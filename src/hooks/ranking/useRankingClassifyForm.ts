import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { postDataApi } from "@crema/hooks/APIHooks";
import { RankingClassifyType } from "@csm/types/Ranking";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { stringToNumber } from "../../utils/helper";

export const useRankingClassifyForm = ({ isEdit = false, defaultValues }) => {
  const navigate = useNavigate();
  const methods = useForm({ defaultValues });
  const infoViewActionsContext = useInfoViewActionsContext();

  const handleBack = () => navigate("/ranking-classify", { replace: true });

  const onSubmit = async (data: RankingClassifyType) => {
    try {
      await postDataApi("ranking", infoViewActionsContext, {
        id: isEdit ? data?.id : undefined,
        name: data.name,
        descriptions: data.desc,
        revenue_from: stringToNumber(String(data.revenueFrom)),
        revenue_to: stringToNumber(String(data.revenueTo)),
        discount: stringToNumber(String(data.discount)),
        relagated_revenue: stringToNumber(String(data.relagatedRevenue)),
        status: data.status,
        ranking_rule: {
          id: data.rankingRule
        },
        point_multiplier: stringToNumber(String(data.point_multiplier)),
        up_ranked_point: stringToNumber(String(data.up_ranked_point))
      });
      navigate("/ranking-classify");
    } catch (error) {
      console.error(error);
    }
  };

  return {
    methods,
    handleBack,
    onSubmit
  };
};
