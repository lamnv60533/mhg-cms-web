import {
  RoutePermittedRole,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import React from "react";
import AddEditUnits from "../../../modules/database/products/AddEditUnits";
import ProductDetail from "../../../modules/database/products/ProductDetail";

const ProductList = React.lazy(
  () => import("../../../modules/database/products/ProductList")
);
// const ProductStock = React.lazy(
//   () => import("../../../modules/database/products/ProductStock")
// );

const ProductUnits = React.lazy(
  () => import("../../../modules/database/products/ProductUnits")
);
// const ProductPrice = React.lazy(
//   () => import("../../../modules/database/products/ProductPrice")
// );
export const productsConfigs = [
  {
    permittedRole: RoutePermittedRole.Products,
    path: "/products/product-info",
    element: <ProductList />
  },
  // {
  //   permittedRole: RoutePermittedRole.Products,
  //   path: "/products/product-stock",
  //   element: <ProductStock />,
  // },
  {
    permittedRole: RoutePermittedRole.Unit,
    path: "/products/unit",
    element: <ProductUnits />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Unit,
    path: "/products/unit/add",
    element: <AddEditUnits isEdit={false} />
  },
  {
    permittedRole: RoutePermittedRoleWrite.Unit,
    path: "/products/unit/edit",
    element: <AddEditUnits isEdit />
  },
  // {
  //   permittedRole: RoutePermittedRole.Products,
  //   path: "/products/price",
  //   element: <ProductPrice />
  // },
  {
    permittedRole: RoutePermittedRoleWrite.Products,
    path: ["/products/product-info/:id"],
    element: <ProductDetail />
  }
];
