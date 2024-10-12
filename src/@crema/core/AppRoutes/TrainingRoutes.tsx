import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Training = React.lazy(
  () => import("../../../modules/database/training/Training")
);
const AddEditTraining = React.lazy(
  () => import("../../../modules/database/training/AddEditTraining")
);

export const trainingConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/training",
    element: <Training />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/training/add",
    element: <AddEditTraining isAddNew />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/training/edit",
    element: <AddEditTraining isAddNew={false} />,
  },
];
