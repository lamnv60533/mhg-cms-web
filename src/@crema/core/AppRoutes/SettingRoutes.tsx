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
const BrandPage = React.lazy(
  () => import("../../../modules/settingPages/BrandPage")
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
    element: <BankInfoCreate isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Bank,
    path: "/bank-info/edit",
    element: <BankInfoCreate isEdit={true} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Category,
    path: "/industry",
    element: <IndustryPage />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Category,
    path: "/brand",
    element: <BrandPage />
  }
];
