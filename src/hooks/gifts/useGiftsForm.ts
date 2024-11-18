import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
// import { postDataApi } from "@crema/hooks/APIHooks"
import { postDataApi } from "@crema/hooks/APIHooks";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { defaultGifts } from "../../utils/constant";
import { stringToNumber } from "../../utils/helper";

export const useGiftsForm = ({ defaultValues = defaultGifts, isEdit }) => {
  const navigate = useNavigate();
  const methods = useForm({ defaultValues });
  const infoViewActionsContext = useInfoViewActionsContext();

  const handleBack = () => navigate("/gifts", { replace: true });

  const onSubmit = async (data: {
    id?: string;
    productsId: string | number;
    numberConvert: string;
    unitId: string;
    unitName: string;
    pointConvert: string;
    industry?: string;
    subIndustry?: string;
    status: string;
  }) => {
    try {
      const transformedData = {
        id: isEdit ? data.id : undefined,
        redemption_quantity: stringToNumber(data.numberConvert),
        redemption_points: stringToNumber(data.pointConvert),
        status: data.status,
        unit: { id: Number(data.unitId) },
        products: { id: data.productsId }
      };

      await postDataApi(
        "gift-redemption",
        infoViewActionsContext,
        transformedData
      );
      navigate("/gifts");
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
