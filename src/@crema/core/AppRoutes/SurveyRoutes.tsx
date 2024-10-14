import { RoutePermittedRole } from "@crema/constants/AppEnums"
import React from "react"

const SurveyForm = React.lazy(
  () => import("../../../modules/surveyPages/SurveyForm")
)

const SurveyType = React.lazy(
  () => import("../../../modules/surveyPages/SurveyType")
)

const SurveyInfo = React.lazy(
  () => import("../../../modules/surveyPages/SurveyInfo")
)


const SurveyTypeCreate = React.lazy(
  () => import("../../../modules/surveyPages/SurveyTypeCreate")
)

export const surveyPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-info",
    element: <SurveyInfo />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-info/create",
    element: <SurveyForm isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-info/edit",
    element: <SurveyForm  isEdit/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-type",
    element: <SurveyType />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-type/create",
    element: <SurveyTypeCreate isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/survey-type/edit",
    element: <SurveyTypeCreate isEdit/>,
  },
]
