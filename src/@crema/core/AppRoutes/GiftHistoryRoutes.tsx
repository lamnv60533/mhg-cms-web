import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const GiftHistory = React.lazy(
  () => import("../../../modules/giftHistoryPage"),
);

export const giftHistoryConfigs = [
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/gift-history",
    element: <GiftHistory />,
  },
];
