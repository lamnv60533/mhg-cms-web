import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Training = React.lazy(
  () => import("../../../modules/database/training/Training")
);
const AddEditTraining = React.lazy(
  () => import("../../../modules/database/training/AddEditTraining")
);

export const campaignConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/campaign",
    element: <Training />,
  },
  // {
  //   permittedRole: RoutePermittedRole.User,
  //   path: "/campaign/add",
  //   element: <AddEditTraining isAddNew />,
  // },
  // {
  //   permittedRole: RoutePermittedRole.User,
  //   path: "/campaign/edit",
  //   element: <AddEditTraining isAddNew={false} />,
  // },
];
