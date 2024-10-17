import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { deleteDataApi, postDataApi, useGetDataApi } from "@crema/hooks/APIHooks.tsx"
import { PER_PAGE } from "@csm/constants/AppConstant"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { batch, useSignal } from "@preact/signals-react"
import { debounce } from "lodash"
import { useCallback, useEffect, useState } from "react"

interface SurveyInfoResponse {
  data: SurveyTable[]
  statusCode?: number
}

const PATH_API = "/v1/surveys"

export const useSurveyInfo = () => {
  const name = useSignal<string>(undefined)
  const [{ apiData, initialUrl, loading }, { setQueryParams }] =
    useGetDataApi<SurveyInfoResponse>(PATH_API, undefined, false, false)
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
      name: name.value,
    })
  }, [page.value, name.value])

  const handleRemove = async (id: number | string) => {
    // Call API to update status
    console.log("Remove item", id)
    await deleteDataApi(`${PATH_API}/${id}`, infoViewActionsContext);
    getData();
  }

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        batch(() => {
          console.log("handleSearch: ", value)
          name.value = value
          page.value = 0
        })
      },
      200,
      { leading: true }
    ),
    []
  )

  const handleStop = async (item: SurveyTable) => {
    const dataPost = { ...item, status: 'inactive' }
    try {
      await postDataApi("/kind-survey", infoViewActionsContext, dataPost)
      infoViewActionsContext.showMessage("Survey info updated successfully!")

      setSurveyItems((prevItems) =>
        prevItems.map((survey) =>
          survey.id === item.id ? { ...survey, status: 'inactive' } : survey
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
    handleSearch,
    handleRemove,
    handleStop,
    setQueryParams,
  }
}
