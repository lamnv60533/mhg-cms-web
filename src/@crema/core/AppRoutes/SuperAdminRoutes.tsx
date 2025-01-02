import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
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
const UserCustomers = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Customer/Listing")
);
const AddCustomerUser = React.lazy(
  () => import("../../../modules/superAdmin/Admin/Customer/Add")
);

export const superAdminConfig = [
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/admin/user",
    element: <User />
  },
  {
    permittedRole: RoutePermittedRoleWrite.MasterUser,
    path: "/admin/user/add",
    element: <AddUser isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.MasterUser,
    path: "/admin/user/edit",
    element: <AddUser isEdit />
  },
  {
    permittedRole: RoutePermittedRole.Role,
    path: "/admin/role",
    element: <Role />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Role,
    path: "/admin/role/add",
    element: <AddRole isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Role,
    path: "/admin/role/edit",
    element: <AddRole isEdit />
  },
  {
    permittedRole: RoutePermittedRole.MasterUser,
    path: "/admin/customer",
    element: <UserCustomers />
  },
  {
    permittedRole: RoutePermittedRoleWrite.MasterUser,
    path: "/admin/customer/add",
    element: <AddCustomerUser isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.MasterUser,
    path: "/admin/customer/edit",
    element: <AddCustomerUser isEdit />
  },
];
