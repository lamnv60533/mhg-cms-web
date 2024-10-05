import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";

const User = React.lazy(
  () => import("../../../modules/seniorAdmin/Admin/User/Listing"),
);

export const seniorAdminConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/user",
    element: <User />,
  },
];
