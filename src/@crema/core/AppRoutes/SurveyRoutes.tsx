import { RoutePermittedRole } from "@crema/constants/AppEnums"
import React from "react"

const SurveyForm = React.lazy(
  () => import("../../../modules/surveyPages/SurveyForm")
)

export const surveyPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey/create",
    element: <SurveyForm />,
  },
]
