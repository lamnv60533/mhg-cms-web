import { useGetDataApi } from "@crema/hooks/APIHooks.tsx"
import { PER_PAGE } from "@csm/constants/AppConstant"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { useSignal } from "@preact/signals-react"
import { useEffect } from "react"

type SurveyType = {
  surveyCount: number
  surveyType: SurveyTable[]
}

interface SurveyTypeResponse {
  data?: { items?: SurveyType[]; total?: number }
  statusCode?: number
}

export const useSurveyType = () => {
  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<SurveyTypeResponse>("/kind-survey", undefined, false, false)

  console.log({
    apiData,
    initialUrl,
    loading,
    setQueryParams,
  })
  const page = useSignal(0)

  const onPageChange = (event: any, value: number) => {
    page.value = value
  }

  const handleRemove = (id: number) => {
    //call api to update status
  }

  const handleDelete = (id: number) => {}

  useEffect(() => {
    setQueryParams({ page: page.value + 1, perPage: PER_PAGE })
  }, [page.value])

  return {
    surveyType: loading ? [] : (apiData.data ?? []),
    surveyCount: 0,
    handleDelete,
    handleRemove,
    page: page,
    initialUrl,
    loading,
    setQueryParams,
  }
}
