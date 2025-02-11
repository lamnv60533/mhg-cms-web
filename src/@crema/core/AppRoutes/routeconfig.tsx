import { RoutePermittedRole } from "@crema/constants/AppEnums";
import { HomeOutlined } from "@mui/icons-material";
import {
  Bell,
  Cube,
  FolderOpen,
  GearSix,
  Leaf,
  Lightning,
  ListDashes,
  Medal,
  Notebook,
  Swatches,
  User,
  UsersThree,
  HouseLine
} from "@phosphor-icons/react";
import { BsDatabaseDash } from "react-icons/bs";
import { GrUserAdmin } from "react-icons/gr";

const routesConfig = [
  {
    id: "app",
    title: "Dashboard",
    messageId: "sidebar.application",
    icon: <HomeOutlined />,
    type: "group",
    url: "/dashboards",
    permittedRole: [RoutePermittedRole.MasterUser, RoutePermittedRole.Role],
    children: [
      {
        id: "dashboard",
        title: "Dashboard",
        messageId: "sidebar.app.dashboard.dashboard",
        type: "item",
        icon: <HouseLine weight="duotone" />,
        url: "/dashboards/dashboard"
      }
    ]
  },

  {
    id: "senior-admin",
    title: "Senior Admin",
    messageId: "sidebar.superAdmin",
    type: "group",
    permittedRole: [RoutePermittedRole.MasterUser, RoutePermittedRole.Role],
    icon: <GrUserAdmin />,
    children: [
      {
        id: "admin",
        title: "Admin",
        messageId: "sidebar.admin",
        type: "collapse",
        permittedRole: [RoutePermittedRole.MasterUser, RoutePermittedRole.Role],
        icon: <User />,
        children: [
          {
            id: "user",
            title: "User",
            messageId: "sidebar.admin.user",
            type: "item",
            permittedRole: [RoutePermittedRole.MasterUser],
            url: "/admin/user"
          },
          {
            id: "customer",
            title: "Customer",
            messageId: "sidebar.admin.customer",
            type: "item",
            permittedRole: [RoutePermittedRole.MasterUser],
            url: "/admin/customer"
          },
          {
            id: "role",
            title: "Role",
            messageId: "sidebar.admin.role",
            type: "item",
            permittedRole: [RoutePermittedRole.Role],
            url: "/admin/role"
          }
        ]
      },
      {
        id: "settings",
        title: "Settings",
        messageId: "sidebar.setting",
        icon: <GearSix />,
        type: "collapse",
        url: "/bank-info",
        permittedRole: [RoutePermittedRole.Bank, RoutePermittedRole.Category],
        children: [
          {
            id: "bank-info",
            title: "Bank Info",
            messageId: "sidebar.setting.bank",
            type: "item",
            permittedRole: [RoutePermittedRole.Bank],
            url: "/bank-info/"
          },
          {
            id: "widgets",
            title: "Widgets",
            messageId: "sidebar.setting.industry",
            type: "item",
            permittedRole: [RoutePermittedRole.Category],
            url: "/industry"
          },
          {
            id: "branding",
            title: "Branding",
            messageId: "sidebar.setting.branding",
            type: "item",
            permittedRole: [RoutePermittedRole.Category],
            url: "/brand"
          }
        ]
      }
    ]
  },
  {
    id: "data",
    title: "Dữ liệu nền",
    messageId: "sidebar.data",
    icon: <BsDatabaseDash />,
    permittedRole: [
      RoutePermittedRole.Products,
      RoutePermittedRole.Training,
      RoutePermittedRole.Surveys,
      RoutePermittedRole.Campaign,
      RoutePermittedRole.PointsMaster,
      RoutePermittedRole.GiftRedemption,
      RoutePermittedRole.Unit,
      RoutePermittedRole.Banner,
      RoutePermittedRole.NotificationMaster,
      RoutePermittedRole.RankingClassify,
      RoutePermittedRole.Customer,
      RoutePermittedRole.KindSurvey
    ],
    type: "group",
    url: "/data",
    children: [
      {
        id: "products",
        title: "Products",
        messageId: "sidebar.data.products",
        icon: <Cube />,
        type: "collapse",
        permittedRole: [RoutePermittedRole.Products, RoutePermittedRole.Unit],
        url: "/products",
        children: [
          {
            id: "product-list",
            title: "Thông tin sản phẩm",
            messageId: "sidebar.data.productInfo",
            type: "item",
            permittedRole: [RoutePermittedRole.Products],
            url: "/products/product-info"
          },
          {
            id: "product-unit",
            title: "Đơn vị tính",
            messageId: "sidebar.data.unitsInfo",
            type: "item",
            permittedRole: [RoutePermittedRole.Unit],
            url: "/products/unit"
          }
        ]
      },
      {
        id: "customer",
        title: "Customer",
        messageId: "sidebar.data.customer",
        icon: <UsersThree />,
        permittedRole: [RoutePermittedRole.Customer],
        type: "item",
        url: "/customer"
      },
      {
        id: "training",
        title: "Training",
        messageId: "sidebar.data.training",
        icon: <Swatches />,
        permittedRole: [RoutePermittedRole.Training],
        type: "item",
        url: "/training"
      },
      {
        id: "survey",
        title: "Survey",
        messageId: "sidebar.survey",
        icon: <ListDashes />,
        type: "collapse",
        permittedRole: [
          RoutePermittedRole.Surveys,
          RoutePermittedRole.KindSurvey
        ],
        url: "",
        children: [
          {
            id: "survey-type",
            title: "Loại khảo sát",
            messageId: "sidebar.survey.type",
            type: "item",
            permittedRole: [RoutePermittedRole.KindSurvey],
            url: "/survey-type"
          },
          {
            id: "survey-info",
            title: "Thông tin khảo sát",
            messageId: "sidebar.survey.info",
            type: "item",
            permittedRole: [RoutePermittedRole.Surveys],
            url: "/survey-info"
          }
        ]
      },
      {
        id: "campaign",
        title: "Campaign",
        messageId: "sidebar.data.campaign",
        icon: <Lightning />,
        permittedRole: [RoutePermittedRole.Campaign],
        type: "item",
        url: "/campaign"
      },
      {
        id: "points",
        title: "Points",
        messageId: "sidebar.points",
        icon: <Leaf />,
        permittedRole: [
          RoutePermittedRole.PointsMaster,
          RoutePermittedRole.GiftRedemption
        ],
        type: "collapse",
        url: "",
        children: [
          {
            id: "setting-points",
            title: "Cài đặt tích lũy điểm",
            messageId: "sidebar.setting.points",
            type: "item",
            permittedRole: [RoutePermittedRole.PointsMaster],
            url: "/points"
          },
          {
            id: "setting-gifts",
            title: "Cài đặt quy đổi quà",
            messageId: "sidebar.setting.gifts",
            type: "item",
            permittedRole: [RoutePermittedRole.GiftRedemption],
            url: "/gifts"
          }
        ]
      },
      {
        id: "ranking",
        title: "Ranking",
        messageId: "sidebar.rankingSetting",
        type: "collapse",
        icon: <Medal />,
        permittedRole: [RoutePermittedRole.RankingClassify],
        children: [
          {
            id: "ranking-classify",
            title: "Ranking Classify",
            messageId: "sidebar.rankingClassification",
            type: "item",
            permittedRole: [RoutePermittedRole.RankingClassify],
            url: "/ranking-classify"
          },
          {
            id: "charter-settings",
            title: "Charter Settings",
            messageId: "sidebar.rankingCharterSetting",
            type: "item",
            permittedRole: [RoutePermittedRole.RankingClassify],
            url: "/charter"
          }
        ]
      },
      {
        id: "notification",
        title: "Notification",
        messageId: "sidebar.notifySetting",
        type: "collapse",
        icon: <Bell />,
        permittedRole: [
          RoutePermittedRole.NotificationMaster,
          RoutePermittedRole.NotificationHistory
        ],
        children: [
          {
            id: "notification-manual",
            title: "Notification Manual",
            messageId: "sidebar.notifyManual",
            type: "item",
            permittedRole: [RoutePermittedRole.NotificationMaster],
            url: "/notification-manual"
          },
          {
            id: "notification-history",
            title: "Notification History",
            messageId: "sidebar.notifyHistory",
            type: "item",
            permittedRole: [RoutePermittedRole.NotificationHistory],
            url: "/notification-history"
          }
        ]
      },
      {
        id: "points",
        title: "Points",
        messageId: "sidebar.fileManage",
        icon: <FolderOpen />,
        permittedRole: [RoutePermittedRole.Banner],
        type: "collapse",
        url: "",
        children: [
          {
            id: "banner",
            title: "Banner",
            messageId: "sidebar.banner",
            type: "item",
            permittedRole: [RoutePermittedRole.Banner],
            url: "/banner"
          }
        ]
      }
    ]
  },
  {
    id: "trading",
    title: "Trading",
    messageId: "sidebar.trading",
    icon: <Notebook />,
    type: "group",
    permittedRole: [
      RoutePermittedRole.SaleOrders,
      RoutePermittedRole.PointsHistories,
      RoutePermittedRole.RankingMaster,
      RoutePermittedRole.GiftRedemption
    ],
    url: "/",
    children: [
      {
        id: "order-history",
        title: "Order History",
        messageId: "sidebar.orderHistory",
        icon: <Notebook />,
        type: "item",
        permittedRole: [RoutePermittedRole.SaleOrders],
        url: "/order-history"
      },
      {
        id: "point-history",
        title: "Point History",
        messageId: "points-histories",
        icon: <Notebook />,
        type: "item",
        permittedRole: [RoutePermittedRole.PointsHistories],
        url: "/point-history"
      },
      {
        id: "gift-history",
        title: "Gift History",
        messageId: "sidebar.giftHistories",
        icon: <Notebook />,
        permittedRole: [RoutePermittedRole.GiftRedemption],

        type: "item",
        url: "/gift-history"
      },
      {
        id: "ranking-history",
        title: "Ranking History",
        messageId: "sidebar.rankingHistories",
        permittedRole: [RoutePermittedRole.RankingMaster],
        icon: <Notebook />,
        type: "item",
        url: "/ranking-history"
      }
    ]
  }
];
export default routesConfig;
