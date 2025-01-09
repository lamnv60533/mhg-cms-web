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
const IndustryCreate = React.lazy(
  () => import("../../../modules/settingPages/IndustryCreate")
);
const BrandPage = React.lazy(
  () => import("../../../modules/settingPages/BrandPage")
); 
const BrandCreate = React.lazy(
  () => import("../../../modules/settingPages/BrandCreate")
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
    path: "/industry/create",
    element: <IndustryCreate  isEdit={false}/>
  },
  {
    permittedRole: RoutePermittedRoleWrite.Category,
    path: "/industry/edit",
    element: <IndustryCreate  isEdit={true}/>
  },
  {
    permittedRole: RoutePermittedRoleWrite.SubCategory,
    path: "/brand",
    element: <BrandPage />
  },
  {
    permittedRole: RoutePermittedRoleWrite.SubCategory,
    path: "/brand/create",
    element: <BrandCreate  isEdit={false}/>
  },
  {
    permittedRole: RoutePermittedRoleWrite.SubCategory,
    path: "/brand/edit",
    element: <BrandCreate  isEdit={true}/>
  },
];
