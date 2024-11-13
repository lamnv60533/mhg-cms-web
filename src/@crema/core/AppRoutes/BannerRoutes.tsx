import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const Banner = React.lazy(() => import("../../../modules/banner/index"));

export const bannerConfig = [
  {
    permittedRole: RoutePermittedRole.Banner,
    path: "/banner",
    element: <Banner />
  }
];
