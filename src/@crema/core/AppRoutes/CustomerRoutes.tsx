import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";
import AddEditCustomer from "../../../modules/customerPage/AddCustomer";
const CustomerPage = React.lazy(() => import("../../../modules/customerPage"));

export const customerConfig = [
  {
    permittedRole: RoutePermittedRole.Customer,
    path: "/customer",
    element: <CustomerPage />
  },
  {
    permittedRole: RoutePermittedRole.Customer,
    path: "/customer/add",
    element: <AddEditCustomer isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.Customer,
    path: "/customer/edit",
    element: <AddEditCustomer isEdit={true} />
  }
];
