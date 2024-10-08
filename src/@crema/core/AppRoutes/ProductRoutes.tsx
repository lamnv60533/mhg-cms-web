import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";
import ProductStock from "../../../modules/database/products/ProductStock";

const ProductList = React.lazy(
  () => import("../../../modules/database/products/ProductList")
);

export const productsConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/product-info",
    element: <ProductList />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/product-stock",
    element: <ProductStock />,
  },
];
