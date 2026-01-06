import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import {
  BaseResponse,
  CampaignAttemptsResponse
} from "@csm/constants/AppInterfaces";
import { useCallback, useEffect, useRef, useState } from "react";
import { useIntl } from "react-intl";
import { getDataApi } from "../APIHooks";

const useCampaignAttempts = (campaignId: string | undefined) => {
  const { messages } = useIntl();
  const infoViewActionsContext = useInfoViewActionsContext();
  const [data, setData] = useState<CampaignAttemptsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const hasFetched = useRef(false);

  const fetchAttempts = useCallback(async () => {
    if (!campaignId) {
      return;
    }

    try {
      setIsLoading(true);
      const response = await getDataApi<BaseResponse<CampaignAttemptsResponse>>(
        `/campaigns/${campaignId}/attempts`,
        infoViewActionsContext,
        {},
        true
      );
      setData(response.data ?? null);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setTimeout(() => {
        infoViewActionsContext.fetchError({
          message: messages["common.fetchDataFailed"] as string
        });
      }, 500);
    }
  }, [campaignId]);

  useEffect(() => {
    if (campaignId && !hasFetched.current) {
      hasFetched.current = true;
      fetchAttempts();
    }
  }, [campaignId, fetchAttempts]);

  // Reset hasFetched when campaignId changes
  useEffect(() => {
    hasFetched.current = false;
  }, [campaignId]);

  return {
    loading: isLoading,
    data: data,
    refetch: fetchAttempts
  };
};

export default useCampaignAttempts;
