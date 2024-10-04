import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const ECommerce = React.lazy(
  () => import("../../../modules/dashboards/ECommerce")
);
const CRM = React.lazy(() => import("../../../modules/dashboards/CRM"));
const Analytics = React.lazy(
  () => import("../../../modules/dashboards/Analytics")
);
const Academy = React.lazy(() => import("../../../modules/dashboards/Academy"));
const Metrics = React.lazy(() => import("../../../modules/dashboards/Metrics"));
const Widgets = React.lazy(() => import("../../../modules/dashboards/Widgets"));

export const dashBoardConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/academy",
    element: <Academy />,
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
    path: "/dashboards/crm",
    element: <CRM />,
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
