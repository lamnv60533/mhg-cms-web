import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import React from "react";

const PointsCreate = React.lazy(
  () => import("../../../modules/pointsPage/pointsCreate")
);

const GiftsSetting = React.lazy(
  () => import("../../../modules/pointsPage/giftsSetting")
);

const PointsSetting = React.lazy(
  () => import("../../../modules/pointsPage/pointsSetting")
);

const GiftsCreate = React.lazy(
  () => import("../../../modules/pointsPage/giftsCreate")
);

export const pointsPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.PointsMaster,
    path: "/points/create",
    element: <PointsCreate isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.PointsMaster,
    path: "/points/edit",
    element: <PointsCreate isEdit={true} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.PointsMaster,
    path: "/points",
    element: <PointsSetting />
  },
  {
    permittedRole: RoutePermittedRole.GiftRedemption,
    path: "/gifts",
    element: <GiftsSetting />
  },
  {
    permittedRole: RoutePermittedRoleWrite.GiftRedemption,
    path: "/gifts/create",
    element: <GiftsCreate isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.GiftRedemption,
    path: "/gifts/edit/",
    element: <GiftsCreate isEdit={true} />
  }
];
