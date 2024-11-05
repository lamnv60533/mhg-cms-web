import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import React from "react";

const Compaign = React.lazy(
  () => import("../../../modules/database/campaign/Campaign")
);
const AddEditCampaign = React.lazy(
  () => import("../../../modules/database/campaign/AddEditCampaign")
);

export const campaignConfig = [
  {
    permittedRole: RoutePermittedRole.Campaign,
    path: "/campaign",
    element: <Compaign />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Campaign,
    path: "/campaign/add",
    element: <AddEditCampaign isAddNew />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Campaign,
    path: "/campaign/edit",
    element: <AddEditCampaign isAddNew={false} />
  }
];
