import { Navigate } from "react-router-dom";

import Error403 from "../../../modules/errorPages/Error403";
import { accountPagesConfigs } from "./AccountRoutes";
import { appsConfig } from "./AppsRoutes";
import { authRouteConfig } from "./AuthRoutes";
import { dashBoardConfigs } from "./DashboardsRoutes";
import { ecommerceConfig } from "./EcommerceRoutes";
import { errorPagesConfigs } from "./ErrorPagesRoutes";
import { extraPagesConfigs } from "./ExtraPagesRoutes";
import { invoiceConfig } from "./InvoiceRoutes";
import { productsConfigs } from "./ProductRoutes";
import { thirdPartyConfigs } from "./ThirdPartyRoutes";
import { userListConfig } from "./UserListRoutes";
import { userPagesConfig } from "./UserPagesRoutes";
import { appsConfig } from "./AppsRoutes";
import { ecommerceConfig } from "./EcommerceRoutes";
import { thirdPartyConfigs } from "./ThirdPartyRoutes";
import { accountPagesConfigs } from "./AccountRoutes";
import { invoiceConfig } from "./InvoiceRoutes";
import { seniorAdminConfig } from "@csm/core/AppRoutes/SeniorAdminRoutes.tsx";

const authorizedStructure = (loginUrl: string) => {
  return {
    fallbackPath: loginUrl,
    unAuthorizedComponent: <Error403 />,
    routes: [
      ...dashBoardConfigs,
      ...productsConfigs,
      ...accountPagesConfigs,
      ...invoiceConfig,
      ...appsConfig,
      ...ecommerceConfig,
      ...thirdPartyConfigs,
      ...extraPagesConfigs,
      ...userPagesConfig,
      ...userListConfig,
      ...seniorAdminConfig,
    ],
  };
};

const publicStructure = (initialUrl: string) => {
  return {
    fallbackPath: initialUrl,
    routes: authRouteConfig,
  };
};
const anonymousStructure = (initialUrl: string) => {
  return {
    routes: errorPagesConfigs.concat([
      {
        path: "/",
        element: <Navigate to={initialUrl} />,
      },
      {
        path: "*",
        element: <Navigate to="/error-pages/error-404" />,
      },
    ]),
  };
};

export { anonymousStructure, authorizedStructure, publicStructure };
