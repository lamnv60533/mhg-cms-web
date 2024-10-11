import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Dashboard = React.lazy(
  () => import("../../../modules/dashboards/Dashboard")
);

export const dashBoardConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/dashboard",
    element: <Dashboard />,
  },
];
