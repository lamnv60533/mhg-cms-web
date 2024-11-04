import { RoutePermittedRole } from "@crema/constants/AppEnums";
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
    permittedRole: RoutePermittedRole.Points,
    path: "/points/create",
    element: <PointsCreate isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.Points,
    path: "/points/edit",
    element: <PointsCreate isEdit={true} />
  },
  {
    permittedRole: RoutePermittedRole.Points,
    path: "/points",
    element: <PointsSetting />
  },
  {
    permittedRole: RoutePermittedRole.GiftRedemption,
    path: "/gifts",
    element: <GiftsSetting />
  },
  {
    permittedRole: RoutePermittedRole.GiftRedemption,
    path: "/gifts/create",
    element: <GiftsCreate isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.GiftRedemption,
    path: "/gifts/edit/",
    element: <GiftsCreate isEdit={true} />
  }
];
