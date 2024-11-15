import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { postDataApi } from "@crema/hooks/APIHooks";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { defaultRankingClassifyType } from "../../utils/constant";
import { RankingClassifyType } from "@csm/types/Ranking";

export const useRankingClassifyForm = ({
  isEdit = false,
  defaultValues = defaultRankingClassifyType
}) => {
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
        revenue_from: data.revenueFrom,
        revenue_to: data.revenueTo,
        discount: data.discount,
        relagated_revenue: Number(data.relagatedRevenue),
        status: data.status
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
