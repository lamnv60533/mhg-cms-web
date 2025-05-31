import { Navigate } from "react-router-dom";

import { bannerConfig } from "@crema/core/AppRoutes/BannerRoutes.tsx";
import { superAdminConfig } from "@crema/core/AppRoutes/SuperAdminRoutes.tsx";
import Error403 from "../../../modules/errorPages/Error403";
import { authRouteConfig } from "./AuthRoutes";
import { campaignConfig } from "./CampaignRoutes";
import { charterConfigs } from "./CharterRoutes.tsx";
import { customerConfig } from "./CustomerRoutes.tsx";
import { dashBoardConfigs } from "./DashboardsRoutes";
import { errorPagesConfigs } from "./ErrorPagesRoutes";
import { giftHistoryConfigs } from "./GiftHistoryRoutes.tsx";
import { notifyConfigs } from "./NotificationRoutes.tsx";
import { orderHistoryConfigs } from "./OrderHistoryRoutes.tsx";
import { pointHistoryConfigs } from "./PointHistoryRoutes.tsx";
import { pointsPagesConfigs } from "./PointsRoutes";
import { productsConfigs } from "./ProductRoutes";
import { rankingHistoryConfigs } from "./RankingHistoryRoutes.tsx";
import { rankingConfigs } from "./RankingRoutes.tsx";
import { settingPagesConfigs } from "./SettingRoutes";
import { surveyPagesConfigs } from "./SurveyRoutes";
import { trainingConfigs } from "./TrainingRoutes";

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
      ...giftHistoryConfigs,
      ...rankingHistoryConfigs,
      ...rankingConfigs,
      ...charterConfigs,
      ...customerConfig
    ]
  };
};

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
