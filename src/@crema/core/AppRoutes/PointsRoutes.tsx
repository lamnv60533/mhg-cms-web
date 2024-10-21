import { RoutePermittedRole } from "@crema/constants/AppEnums"
import React from "react"

const PointsCreate = React.lazy(
  () => import("../../../modules/pointsPage/pointsCreate")
)

const GiftsSetting = React.lazy(
  () => import("../../../modules/pointsPage/giftsSetting")
)

const PointsSetting = React.lazy(
  () => import("../../../modules/pointsPage/pointsSetting")
)

const GiftsCreate = React.lazy(
  () => import("../../../modules/pointsPage/giftsCreate")
)


export const pointsPagesConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/points/create",
    element: <PointsCreate isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/points/edit/:id",
    element: <PointsCreate isEdit={true}/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/points",
    element: <PointsSetting />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/gifts",
    element: <GiftsSetting />,
  },
  {
    permittedRole: RoutePermittedRole.User, 
    path: "/gifts/create",
    element: <GiftsCreate isEdit={false}/>,
  },
  {
    permittedRole: RoutePermittedRole.User, 
    path: "/gifts/edit/:id",
    element: <GiftsCreate isEdit={true}/>,
  },
]
