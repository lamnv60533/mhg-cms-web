import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const RankingCharter = React.lazy(
  () => import("../../../modules/ranking/RankingCharter"),
);
const AddEditRankingCharter = React.lazy(
  () => import("../../../modules/ranking/RankingCharter/AddEditRankingCharter")
);

export const charterConfigs = [
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/charter",
    element: <RankingCharter/>,
  },
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/charter/add",
    element: <AddEditRankingCharter isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.RankingClassify,
    path: "/charter/edit",
    element: <AddEditRankingCharter isEdit/>,
  },
];
