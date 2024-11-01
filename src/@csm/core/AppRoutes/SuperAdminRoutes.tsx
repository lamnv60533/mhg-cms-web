import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";

const User = React.lazy(
  () => import("../../../modules/superAdmin/Admin/User/Listing"),
);
const Role = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Role/Listing"),
);
const AddRole = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Role/Add"),
);
const AddUser = React.lazy(
  () => import("../../../modules/superAdmin/Admin/User/Add"),
);

export const superAdminConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/user",
    element: <User />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/user/add",
    element: <AddUser isEdit={false} />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/user/edit",
    element: <AddUser isEdit />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/role",
    element: <Role />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/role/add",
    element: <AddRole isEdit={false} />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/admin/role/edit",
    element: <AddRole isEdit />,
  },
];
