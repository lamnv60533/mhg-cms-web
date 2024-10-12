import { RoutePermittedRole } from "@crema/constants/AppEnums"
import React from "react"

const SurveyForm = React.lazy(
  () => import("../../../modules/surveyPages/SurveyForm")
)

const SurveyType = React.lazy(
  () => import("../../../modules/surveyPages/SurveyType")
)

export const surveyPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey/create",
    element: <SurveyForm />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey/type",
    element: <SurveyType />,
  },
]
