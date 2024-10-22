import useCommonGetList from "@crema/hooks/useCommonGetList"
import { SurveyTable } from "@csm/types/survey/SurveyType"

export const useSurveyType = () => {
  const { data: orderData, ...props } = useCommonGetList<SurveyTable>({
    url: "/kind-survey",
  })

  return {
    data: orderData,
    ...props,
  }
}
