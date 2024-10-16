import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { postDataApi, useGetDataApi } from "@crema/hooks/APIHooks.tsx"
import { PER_PAGE } from "@csm/constants/AppConstant"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { useSignal } from "@preact/signals-react"
import { useCallback, useEffect, useState } from "react"

interface SurveyInfoResponse {
  data: SurveyTable[]
  statusCode?: number
}

export const useSurveyInfo = () => {
  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<SurveyInfoResponse>("/kind-survey", undefined, false, false)
  const infoViewActionsContext = useInfoViewActionsContext()

  const [surveyItems, setSurveyItems] = useState<SurveyTable[]>([])
  const page = useSignal(0)

  useEffect(() => {
    if (apiData?.data) {
      setSurveyItems(apiData.data)
    }
  }, [apiData])

  const getData = useCallback(() => {
    setQueryParams({
      page: page.value + 1,
      perPage: PER_PAGE,
    })
  }, [page.value])

  const handleRemove = (id: number) => {
    // Call API to update status
    console.log("Remove item", id)
  }

  const handleStop = async (item: SurveyTable) => {
    const dataPost = { ...item, status: false }
    try {
      await postDataApi("/kind-survey", infoViewActionsContext, dataPost)
      infoViewActionsContext.showMessage("Survey info updated successfully!")

      setSurveyItems((prevItems) =>
        prevItems.map((survey) =>
          survey.id === item.id ? { ...survey, status: false } : survey
        )
      )
      // Update the state to reflect the change in the UI
      // setQueryParams({ page: page.value + 1, perPage: PER_PAGE });
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getData()
  }, [page.value])

  return {
    surveyInfo: loading ? [] : surveyItems,
    surveyCount: surveyItems.length,
    page: page,
    initialUrl,
    loading,
    total: 20,
    handleRemove,
    handleStop,
    setQueryParams,
  }
}
