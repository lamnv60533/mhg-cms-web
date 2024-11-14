import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const PointHistory = React.lazy(
  () => import("../../../modules/pointHistoryPage"),
);

export const pointHistoryConfigs = [
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/point-history",
    element: <PointHistory />,
  },
];
