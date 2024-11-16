import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const RankingClassify = React.lazy(
  () => import("../../../modules/ranking/RankingClassify"),
);
const AddEditRankingClassify = React.lazy(
  () => import("../../../modules/ranking/RankingClassify/AddEditRankingClassify")
);

export const rankingConfigs = [
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/ranking-classify",
    element: <RankingClassify/>,
  },
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/ranking-classify/add",
    element: <AddEditRankingClassify isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/ranking-classify/edit",
    element: <AddEditRankingClassify isEdit/>,
  },
];
