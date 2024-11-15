import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const RankingHistory = React.lazy(
  () => import("../../../modules/rankingHistoryPage"),
);

export const rankingHistoryConfigs = [
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/ranking-history",
    element: <RankingHistory />,
  },
];
