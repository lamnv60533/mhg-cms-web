import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { postDataApi } from "@crema/hooks/APIHooks";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { optionMethod } from "../../modules/pointsPage/pointsCreate";
import { defaultPoints } from "../../utils/constant";
import { stringToNumber } from "../../utils/helper";

export const usePointsForm = ({
  defaultValues = defaultPoints,
  isEdit = false
}) => {
  const navigate = useNavigate();

  const methods = useForm({
    defaultValues: {
      ...defaultValues,
      dateTo: dayjs(defaultValues.dateTo),
      dateFrom: dayjs(defaultValues.dateFrom)
    }
  });
  const infoViewActionsContext = useInfoViewActionsContext();

  const handleBack = () => navigate("/points", { replace: true });

  const onSubmit = async (data: {
    id?: string;
    title: string;
    present: string;
    method: string;
    dateFrom: string | dayjs.Dayjs;
    dateTo: string | dayjs.Dayjs;
    subIndustry: string;
    money: string;
    point: string;
    status: string;
    min_order_amount: string;
    ranking_id: string;
  }) => {
    try {
      await postDataApi("points-master", infoViewActionsContext, {
        id: isEdit ? data?.id : undefined,
        title: data.title,
        accumulation_method: data.method,
        start_date: data.dateFrom,
        end_date: data.dateTo,
        price: optionMethod[data.method]?.applyMoney
          ? stringToNumber(data.money)
          : undefined,
        point_amount: stringToNumber(data.point),
        status: data.status,
        subCategoryId: data.subIndustry,
        descriptions: data.present,
        min_order_amount: optionMethod[data.method]?.applyMoney
          ? stringToNumber(data.min_order_amount)
          : undefined,
        ranking_id: data.ranking_id
      });
      navigate("/points");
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
