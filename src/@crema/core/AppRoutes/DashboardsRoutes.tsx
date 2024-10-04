import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Dashboard = React.lazy(
  () => import("../../../modules/dashboards/Dashboard")
);

const ECommerce = React.lazy(
  () => import("../../../modules/dashboards/ECommerce")
);
const Analytics = React.lazy(
  () => import("../../../modules/dashboards/Analytics")
);
const Metrics = React.lazy(() => import("../../../modules/dashboards/Metrics"));
const Widgets = React.lazy(() => import("../../../modules/dashboards/Widgets"));

export const dashBoardConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/dashboard",
    element: <Dashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/analytics",
    element: <Analytics />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/e-commerce",
    element: <ECommerce />,
  },

  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/metrics",
    element: <Metrics />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/widgets",
    element: <Widgets />,
  },
];
