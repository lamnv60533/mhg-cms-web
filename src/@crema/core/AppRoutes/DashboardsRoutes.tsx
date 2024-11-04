import { RoutePermittedRole } from "@crema/constants/AppEnums";
import { Box } from "@mui/material";
import React from "react";

const Dashboard = React.lazy(
  () => import("../../../modules/dashboards/Dashboard")
);

export const dashBoardConfigs = [
  {
    permittedRole: [RoutePermittedRole.Guest, RoutePermittedRole.SaleOrders],
    path: "/dashboards/dashboard",
    element: <Box></Box> //<Dashboard />,
  }
];
