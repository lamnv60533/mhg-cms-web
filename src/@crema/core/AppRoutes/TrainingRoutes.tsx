import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import React from "react";

const Training = React.lazy(
  () => import("../../../modules/database/training/Training")
);
const AddEditTraining = React.lazy(
  () => import("../../../modules/database/training/AddEditTraining")
);

export const trainingConfigs = [
  {
    permittedRole: RoutePermittedRole.Training,
    path: "/training",
    element: <Training />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Training,
    path: "/training/add",
    element: <AddEditTraining isAddNew />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Training,
    path: "/training/edit",
    element: <AddEditTraining isAddNew={false} />
  }
];
