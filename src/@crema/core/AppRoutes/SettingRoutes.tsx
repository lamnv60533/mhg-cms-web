import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import React from "react";

const BankInfo = React.lazy(
  () => import("../../../modules/settingPages/BankInfo")
);
const BankInfoCreate = React.lazy(
  () => import("../../../modules/settingPages/BankInfoCreate")
);
const IndustryPage = React.lazy(
  () => import("../../../modules/settingPages/IndustryPage")
);

export const settingPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.Bank,
    path: "/bank-info",
    element: <BankInfo />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Bank,
    path: "/bank-info/create",
    element: <BankInfoCreate />
  },
  {
    permittedRole: RoutePermittedRoleWrite.SubCategory,
    path: "/industry",
    element: <IndustryPage />
  }
];
