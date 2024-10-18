import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { deleteDataApi, postDataApi, useGetDataApi } from "@crema/hooks/APIHooks.tsx"
import useCommonGetList from "@crema/hooks/useCommonGetList"
import { PER_PAGE } from "@csm/constants/AppConstant"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { batch, useSignal } from "@preact/signals-react"
import { debounce } from "lodash"
import { useCallback, useEffect, useState } from "react"

interface SurveyInfoResponse {
  data: SurveyTable[]
  statusCode?: number
}

const PATH_API = "surveys"

export const useSurveyInfo = () => {
  const infoViewActionsContext = useInfoViewActionsContext()
  const { data: orderData, ...props } = useCommonGetList<
    SurveyTable,
    SurveyTable
  >({
    url: "/surveys",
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
      await postDataApi("surveys", infoViewActionsContext, dataPost)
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
