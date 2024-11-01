import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Compaign = React.lazy(
  () => import("../../../modules/database/campaign/Campaign")
);
const AddEditCampaign = React.lazy(
  () => import("../../../modules/database/campaign/AddEditCampaign")
);

export const campaignConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/campaign",
    element: <Compaign />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/campaign/add",
    element: <AddEditCampaign isAddNew />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/campaign/edit",
    element: <AddEditCampaign isAddNew={false} />,
  },
];
