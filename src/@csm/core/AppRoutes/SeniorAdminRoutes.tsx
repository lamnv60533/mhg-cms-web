import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";

const User = React.lazy(
  () => import("../../../modules/seniorAdmin/Admin/User/Listing"),
);
const Role = React.lazy(
  () => import("../../../modules/seniorAdmin/Admin/Role/Listing"),
);
const AddRole = React.lazy(
  () => import("../../../modules/seniorAdmin/Admin/Role/Add"),
);

export const seniorAdminConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/user",
    element: <User />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/role",
    element: <Role />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/role/add",
    element: <AddRole />,
  },
];
