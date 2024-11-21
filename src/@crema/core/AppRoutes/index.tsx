import { Navigate } from "react-router-dom";

import { superAdminConfig } from "@crema/core/AppRoutes/SuperAdminRoutes.tsx";
import Error403 from "../../../modules/errorPages/Error403";
import { authRouteConfig } from "./AuthRoutes";
import { campaignConfig } from "./CampaignRoutes";
import { dashBoardConfigs } from "./DashboardsRoutes";
import { errorPagesConfigs } from "./ErrorPagesRoutes";
import { notifyConfigs } from "./NotificationRoutes.tsx";
import { orderHistoryConfigs } from "./OrderHistoryRoutes.tsx"
import { pointsPagesConfigs } from "./PointsRoutes";
import { productsConfigs } from "./ProductRoutes";
import { settingPagesConfigs } from "./SettingRoutes";
import { surveyPagesConfigs } from "./SurveyRoutes";
import { trainingConfigs } from "./TrainingRoutes";
import { pointHistoryConfigs } from "./PointHistoryRoutes.tsx";
import { bannerConfig } from "@crema/core/AppRoutes/BannerRoutes.tsx";
import { giftHistoryConfigs } from "./GiftHistoryRoutes.tsx";
import { rankingHistoryConfigs } from "./RankingHistoryRoutes.tsx";
import { rankingConfigs } from "./RankingRoutes.tsx";
import { charterConfigs } from "./CharterRoutes.tsx";
import { customerConfig } from "./CustomerRoutes.tsx";

const authorizedStructure = (loginUrl: string) => {
  return {
    fallbackPath: loginUrl,
    unAuthorizedComponent: <Error403 />,
    routes: [
      ...dashBoardConfigs,
      ...productsConfigs,
      ...superAdminConfig,
      ...settingPagesConfigs,
      ...trainingConfigs,
      ...surveyPagesConfigs,
      ...campaignConfig,
      ...pointsPagesConfigs,
      ...notifyConfigs,
      ...orderHistoryConfigs,
      ...pointHistoryConfigs,
      ...bannerConfig,
      ...orderHistoryConfigs,
      ...giftHistoryConfigs,
      ...rankingHistoryConfigs,
      ...rankingConfigs,
      ...charterConfigs,
      ...customerConfig
    ],
  }
}

const publicStructure = (initialUrl: string) => {
  return {
    fallbackPath: initialUrl,
    routes: authRouteConfig
  };
};
const anonymousStructure = (initialUrl: string) => {
  return {
    routes: errorPagesConfigs.concat([
      {
        path: "/",
        element: <Navigate to={initialUrl} />
      },
      {
        path: "*",
        element: <Navigate to="/error-pages/error-404" />
      }
    ])
  };
};

export { anonymousStructure, authorizedStructure, publicStructure };
