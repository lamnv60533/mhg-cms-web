import { RoutePermittedRole } from "@crema/constants/AppEnums";
import {
  Cube,
  FolderOpen,
  Leaf,
  Lightning,
  ListDashes,
  Swatches,
  User,
  Notebook,
} from "@phosphor-icons/react";
import { BsDatabaseDash } from "react-icons/bs";
import { GrUserAdmin } from "react-icons/gr";

const routesConfig = [
  // {
  //   id: "app",
  //   title: "Dashboard",
  //   messageId: "sidebar.application",
  //   icon: <HomeOutlined />,
  //   type: "group",
  //   url: "/dashboards",
  //   children: [
  //     {
  //       id: "dashboard",
  //       title: "Dashboard",
  //       messageId: "sidebar.app.dashboard.dashboard",
  //       type: "item",
  //       icon: <HouseLine weight="duotone" />,
  //       url: "/dashboards/dashboard",
  //     },
  //   ],
  // },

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
            id: "role",
            title: "Role",
            messageId: "sidebar.admin.role",
            type: "item",
            permittedRole: [RoutePermittedRole.Role],
            url: "/admin/role"
          }
        ]
      }
      // {
      //   id: "settings",
      //   title: "Settings",
      //   messageId: "sidebar.setting",
      //   icon: <GearSix />,
      //   type: "collapse",
      //   url: "/bank-info",
      //   children: [
      //     {
      //       id: "bank-info",
      //       title: "Bank Info",
      //       messageId: "sidebar.setting.bank",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/bank-info/",
      //     },
      //     {
      //       id: "widgets",
      //       title: "Widgets",
      //       messageId: "sidebar.setting.industry",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/industry",
      //     },
      //   ],
      // },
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
      RoutePermittedRole.Unit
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
          // {
          //   id: "product-stock",
          //   title: "Thông tin tồn kho",
          //   messageId: "sidebar.data.productStock",
          //   type: "item",
          //   permittedRole: [RoutePermittedRole.User, RoutePermittedRole.Admin],
          //   url: "/products/product-stock"
          // }
          // {
          //   id: "product-price",
          //   title: "Thông tin giá",
          //   messageId: "sidebar.data.productPriceInfo",
          //   type: "item",
          //   permittedRole: [RoutePermittedRole.User],
          //   url: "/products/price",
          // },
        ]
      },
      // {
      //   id: "",
      //   title: "",
      //   messageId: "dashboard.clients",
      //   icon: <UsersThree />,
      //   type: "item",
      //   url: "/",
      // },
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
      // {
      //   id: "ranking",
      //   title: "Ranking",
      //   messageId: "Cài đặt Ranking",
      //   type: "collapse",
      //   icon: <Medal />,
      //   children: [
      //     {
      //       id: "ranking-classify",
      //       title: "Ranking Classify",
      //       messageId: "Phân loại Ranking",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/",
      //     },
      //     {
      //       id: "charter-settings",
      //       title: "Charter Settings",
      //       messageId: "Cài đặt điều lệ",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/",
      //     },
      //   ],
      // },
      // {
      //   id: "notification",
      //   title: "Notification",
      //   messageId: "sidebar.notifySetting",
      //   type: "collapse",
      //   icon: <img src={Bell} alt="" />,
      //   children: [
      //     {
      //       id: "notification-manual",
      //       title: "Notification Manual",
      //       messageId: "sidebar.notifyManual",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/notification-manual",
      //     },
      //     {
      //       id: "notification-history",
      //       title: "Notification History",
      //       messageId: "sidebar.notifyHistory",
      //       type: "item",
      //       permittedRole: [RoutePermittedRole.User],
      //       url: "/notification-history",
      //     },
      //   ],
      // },
    ],
  },
  {
    id: "trading",
    title: "Trading",
    messageId: "Giao dịch",
    icon: <Notebook />,
    type: "group",
    permittedRole: [RoutePermittedRole.MasterUser],
    url: "/",
    children: [
      {
        id: "order-history",
        title: "Order History",
        messageId: "sidebar.orderHistory",
        icon: <Notebook />,
        type: "item",
        permittedRole: [RoutePermittedRole.MasterUser],
        url: "/order-history",
      },
      //   {
      //     id: "",
      //     title: "",
      //     messageId: "Lịch sử tích điểm",
      //     icon: <Notebook />,
      //     type: "item",
      //     url: "/",
      //   },
      //   {
      //     id: "",
      //     title: "",
      //     messageId: "Lịch sử đổi quà",
      //     icon: <Notebook />,
      //     type: "item",
      //     url: "/",
      //   },
      //   {
      //     id: "",
      //     title: "",
      //     messageId: "Thông tin Ranking",
      //     icon: <Notebook />,
      //     type: "item",
      //     url: "/",
      //   }
    ],
  },
      {
        id: "banner",
        title: "Banner",
        messageId: "sidebar.banner",
        type: "item",
        url: "/banner",
        permittedRole: [RoutePermittedRole.Banner],
        icon: <FolderOpen />
      }
  // {
  //   id: "",
  //   title: "",
  //   messageId: "Giao dịch",
  //   icon: <HomeOutlined />,
  //   type: "group",
  //   url: "/",
  //   children: [
  //     {
  //       id: "",
  //       title: "",
  //       messageId: "Lịch sử đơn hàng",
  //       icon: <Notebook />,
  //       type: "item",
  //       url: "/",
  //     },
  //     {
  //       id: "",
  //       title: "",
  //       messageId: "Lịch sử tích điểm",
  //       icon: <Notebook />,
  //       type: "item",
  //       url: "/",
  //     },
  //     {
  //       id: "",
  //       title: "",
  //       messageId: "Lịch sử đổi quà",
  //       icon: <Notebook />,
  //       type: "item",
  //       url: "/",
  //     },
  //     {
  //       id: "",
  //       title: "",
  //       messageId: "Thông tin Ranking",
  //       icon: <Notebook />,
  //       type: "item",
  //       url: "/",
  //     }
  //   ],
  // },
];
export default routesConfig;
