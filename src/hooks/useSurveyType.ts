import { useGetDataApi } from "@crema/hooks/APIHooks.tsx"
import { surveyTypeData } from "@crema/mockapi/fakedb/survey"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { useEffect, useState } from "react"

type SurveyType = {
  surveyCount: number
  surveyType: SurveyTable[]
}

export const useSurveyType = () => {
  const [surveyTypeState, setSurveyTypeState] = useState(surveyTypeData)

  const [
    {
      apiData: { surveyType, surveyCount },
    },
    { setQueryParams },
  ] = useGetDataApi<SurveyType>(
    "/api/survey/type",
    {
      surveyType: [],
      surveyCount: 0,
    } as SurveyType,
    {},
    false
  )
  const [page, setPage] = useState(0)
  const [search, setSearchQuery] = useState("")

  const onPageChange = (event: any, value: number) => {
    setPage(value)
  }

  const handleRemove = (id: number) => {
    setSurveyTypeState((prevState) =>
      prevState.map((item) =>
        item.id === id ? { ...item, status: "inactive" } : item
      )
    )
    //call api to update status
  }

  const handleDelete = (id: number) => {
    setSurveyTypeState((prevState) =>
      prevState.filter((item) => item.id !== id)
    )
  }


  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value)
    console.log("onSearchCustomer: ", e.target.value)
    setPage(0)
  }

  useEffect(() => {
    setQueryParams({ search, page })
  }, [search, page])

  return {
    surveyType: surveyTypeState,
    surveyCount: surveyTypeData.length,
    page,
    handleDelete,
    handleRemove,
    onPageChange,
    onSearchCustomer,
  }
}
