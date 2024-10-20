import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { BaseListResponse, TrainingItem } from "@csm/constants/AppInterfaces";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { useSignal } from "@preact/signals-react";
import { useEffect } from "react";
import { getDataApi } from "../APIHooks";

const useAddEditCampaign = () => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const training = useSignal<TrainingItem[] | null>([]);
  const survey = useSignal<SurveyInfoTable[] | null>([]);
  const isLoading = useSignal(false);
  const getInitialData = async () => {
    try {
      isLoading.value = true;
      const trainingRes = getDataApi<BaseListResponse<TrainingItem>>(
        "/training",
        infoViewActionsContext
      );
      const surveyRes = getDataApi<BaseListResponse<SurveyInfoTable>>(
        "/surveys",
        infoViewActionsContext,
        { page: 1, perPage: 100 }
      );
      const [trainingData, surveyData] = await Promise.all([
        trainingRes,
        surveyRes,
      ]);
      training.value = trainingData.data.items;
      survey.value = surveyData.data.items;
      isLoading.value = false;
    } catch (error) {
      isLoading.value = false;
      infoViewActionsContext.fetchError("Lấy dữ liệu thất bại");
    }
    // training.value = trainingData;
  };
  useEffect(() => {
    getInitialData();
    //
  }, []);
  return {
    loading: isLoading.value,
    training: training.value,
    survey: survey.value,
  };
};

export default useAddEditCampaign;
