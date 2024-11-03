import { RoutePermittedRole } from "@crema/constants/AppEnums";
import React from "react";
import AddEditUnits from "../../../modules/database/products/AddEditUnits";
import ProductDetail from "../../../modules/database/products/ProductDetail";

const ProductList = React.lazy(
  () => import("../../../modules/database/products/ProductList")
);
const ProductStock = React.lazy(
  () => import("../../../modules/database/products/ProductStock")
);

const ProductUnits = React.lazy(
  () => import("../../../modules/database/products/ProductUnits")
);
const ProductPrice = React.lazy(
  () => import("../../../modules/database/products/ProductPrice")
);
export const productsConfigs = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/product-info",
    element: <ProductList />
  },
  // {
  //   permittedRole: RoutePermittedRole.User,
  //   path: "/products/product-stock",
  //   element: <ProductStock />,
  // },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/unit",
    element: <ProductUnits />
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/unit/add",
    element: <AddEditUnits isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/unit/edit",
    element: <AddEditUnits isEdit />
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/products/price",
    element: <ProductPrice />
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: ["/products/product-info/:id"],
    element: <ProductDetail />
  }
];
