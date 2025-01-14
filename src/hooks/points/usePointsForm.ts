import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks";
import { BaseResponse } from "@csm/constants/AppInterfaces";
import { useSignal } from "@preact/signals-react";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Area } from "recharts";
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
  const areas = useSignal<Area>();

  const getAreas = async () => {
    const res = await getDataApi<BaseResponse<Area>>(
      "/utility/geo/group-district",
      infoViewActionsContext
    );
    areas.value = res.data;
  };
  const handleBack = () => navigate("/points", { replace: true });

  useEffect(() => {
    getAreas();
  }, []);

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
    product_category: string[];
    location: string[];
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
        ranking_id: data.ranking_id,
        product_category: data.product_category,
        location: data.location
      });
      navigate("/points");
    } catch (error) {
      console.error(error);
    }
  };

  return {
    methods,
    areas,
    handleBack,
    onSubmit
  };
};
