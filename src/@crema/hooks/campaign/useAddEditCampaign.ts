import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { Status } from "@csm/constants/AppEnums";
import {
  BaseListResponse,
  CampaignItemRequest,
  TrainingItem
} from "@csm/constants/AppInterfaces";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { useSignal } from "@preact/signals-react";
import { useCallback, useEffect } from "react";
import { useIntl } from "react-intl";
import { getDataApi, postDataApi } from "../APIHooks";

const useAddEditCampaign = () => {
  const { messages } = useIntl();
  const infoViewActionsContext = useInfoViewActionsContext();
  const training = useSignal<TrainingItem[] | null>([]);
  const survey = useSignal<SurveyInfoTable[] | null>([]);
  const trainingFull = useSignal<TrainingItem[] | null>([]);
  const surveyFull = useSignal<SurveyInfoTable[] | null>([]);
  const isLoading = useSignal(false);
  const getInitialData = async () => {
    try {
      isLoading.value = true;
      const trainingRes = getDataApi<BaseListResponse<TrainingItem>>(
        "/training",
        infoViewActionsContext,
        {},
        true
      );
      const surveyRes = getDataApi<BaseListResponse<SurveyInfoTable>>(
        "/surveys",
        infoViewActionsContext,
        {},
        true
      );
      const [trainingData, surveyData] = await Promise.all([
        trainingRes,
        surveyRes
      ]);
      training.value = trainingData.data.items.filter(
        (item) => item.status === Status.active
      );
      survey.value = surveyData.data.items.filter(
        (item) => item.status === Status.active
      );
      trainingFull.value = trainingData.data.items;
      surveyFull.value = surveyData.data.items;
      isLoading.value = false;
    } catch (error) {
      isLoading.value = false;
      setTimeout(() => {
        infoViewActionsContext.fetchError({
          message: messages["common.fetchDataFailed"] as string
        });
      }, 500);
    }
  };
  useEffect(() => {
    getInitialData();
  }, []);

  const addEditCampaign = useCallback((data: CampaignItemRequest) => {
    return postDataApi("/campaigns", infoViewActionsContext, data);
  }, []);

  return {
    loading: isLoading.value,
    training: training.value,
    trainingFull: trainingFull.value,
    surveyFull: surveyFull.value,
    survey: survey.value,
    addEditCampaign
  };
};

export default useAddEditCampaign;
