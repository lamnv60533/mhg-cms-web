import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const OrderHistory = React.lazy(
  () => import("../../../modules/orderHistoryPage"),
);

export const orderHistoryConfigs = [
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/order-history",
    element: <OrderHistory />,
  },
];
