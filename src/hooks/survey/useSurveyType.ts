import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { postDataApi } from "@crema/hooks/APIHooks"
import useCommonGetList from "@crema/hooks/useCommonGetList"
import { SurveyTable } from "@csm/types/survey/SurveyType"

export const useSurveyType = () => {
  const infoViewActionsContext = useInfoViewActionsContext()
  const { data: orderData, ...props } = useCommonGetList<
    SurveyTable,
    SurveyTable
  >({
    url: "/kind-survey",
    mapData: (item) => {
      return {
        id: item.id,
        name: item.name,
        describe: item.describe,
        status: item.status,
        note: item.note,
      }
    },
  })

  const handleStop = async (item: SurveyTable) => {
    const dataPost = { ...item,status: false }
    try {
      await postDataApi("kind-survey", infoViewActionsContext, dataPost)
      infoViewActionsContext.showMessage("Survey info updated successfully!")
      props.getData()
    } catch (error) {
      console.error(error)
    }
  }

  return {
    data: orderData,
    handleStop,
    ...props,
  }
}
