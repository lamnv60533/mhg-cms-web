import { surveyTypeData } from "@crema/mockapi/fakedb/survey"
import { AxiosRequestConfig } from "axios"
import mock from "../MockConfig"

mock.onGet("/api/survey/type").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params

  let surveyType = [...surveyTypeData]

  if (search) {
    surveyType = surveyType.filter((survey) =>
      survey.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  return [
    200,
    {
      surveyCount: surveyType.length,
      surveyType: surveyType.splice(page * 10, (page + 1) * 10),
    },
  ]
})
