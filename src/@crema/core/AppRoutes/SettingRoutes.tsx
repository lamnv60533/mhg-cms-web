import { RoutePermittedRole } from "@crema/constants/AppEnums"
import React from "react"

const BankInfo = React.lazy(
  () => import("../../../modules/settingPages/BankInfo")
)
const BankInfoCreate = React.lazy(
  () => import("../../../modules/settingPages/BankInfoCreate")
)
const IndustryPage = React.lazy(
  () => import("../../../modules/settingPages/IndustryPage")
)

export const settingPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/bank-info",
    element: <BankInfo />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/bank-info/create",
    element: <BankInfoCreate />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/industry",
    element: <IndustryPage />,
  },
]
