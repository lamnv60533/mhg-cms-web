import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Training = React.lazy(
  () => import("../../../modules/database/training/Training")
);

export const trainingConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/training",
    element: <Training />,
  },
];
