import { RoutePermittedRole } from "@crema/constants/AppEnums"
import BankInfo from "../../../modules/settingPages/BankInfo"
import BankInfoCreate from "../../../modules/settingPages/BankInfoCreate"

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
]
