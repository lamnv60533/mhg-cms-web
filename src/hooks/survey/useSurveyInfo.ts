import useCommonGetList from "@crema/hooks/useCommonGetList"
import { SurveyTable } from "@csm/types/survey/SurveyType"

export const useSurveyInfo = () => {
  const { data: surveyData, ...props } = useCommonGetList<any>({
    url: "/surveys",
    mapData: (item) => {
      return {
        id: item.id|| "",
        name: item.name,
        status: item.status|| "",
        describe: item.descriptions || "",
        note: item.note || "",
        created_at: item.created_at || "",
        question_ids: item.question_ids || [],
        typeSurvey: item.kind_surveyId || {},
      }
    },
  })

  return {
    data: surveyData,
    ...props,
  }
}
