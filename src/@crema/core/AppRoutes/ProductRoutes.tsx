import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";

const ProductList = React.lazy(
  () => import("../../../modules/database/products/ProductList")
);

export const productsConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/product-info",
    element: <ProductList />,
  },
];
