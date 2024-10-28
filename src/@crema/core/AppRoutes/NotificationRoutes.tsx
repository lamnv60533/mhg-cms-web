import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const NotificationManual = React.lazy(
  () => import("../../../modules/notifySetting/notifyManual"),
);
const NotificationHistory = React.lazy(
  () => import("../../../modules/notifySetting/notifyHistory"),
);

const NotificationManualAdd = React.lazy(
  () => import("../../../modules/notifySetting/notifyManualAdd/index"),
);

export const notifyConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/notification-manual",
    element: <NotificationManual />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/notification-history",
    element: <NotificationHistory />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/notification-manual/add",
    element: <NotificationManualAdd />,
  },
];
