import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";
const CustomerPage = React.lazy(() => import("../../../modules/customerPage"));

export const customerConfig = [
  {
    permittedRole: RoutePermittedRole.Customer,
    path: "/customer",
    element: <CustomerPage />
  }
];
