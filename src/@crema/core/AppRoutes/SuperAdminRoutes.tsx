import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const User = React.lazy(
  () => import("../../../modules/superAdmin/Admin/User/Listing")
);
const Role = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Role/Listing")
);
const AddRole = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Role/Add")
);
const AddUser = React.lazy(
  () => import("../../../modules/superAdmin/Admin/User/Add")
);

export const superAdminConfig = [
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/user",
    element: <User />
  },
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/user/add",
    element: <AddUser isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/user/edit",
    element: <AddUser isEdit />
  },
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/role",
    element: <Role />
  },
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/role/add",
    element: <AddRole isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.Admin,
    path: "/admin/role/edit",
    element: <AddRole isEdit />
  }
];
