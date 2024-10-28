import { RoutePermittedRole } from "@crema/constants/AppEnums"
import HomeOutlined from "@mui/icons-material/HomeOutlined"
import { AiOutlineUnorderedList } from "react-icons/ai"
import { BsBook, BsBox2, BsDatabaseDash, BsLightning } from "react-icons/bs"
import { GrUserAdmin } from "react-icons/gr"
import { IoSettingsOutline } from "react-icons/io5"
import { PiLeaf } from "react-icons/pi"
// import PersonIcon from '@mui/icons-material/Person';
import { RiHome2Line } from "react-icons/ri"
import { IoIosNotificationsOutline } from "react-icons/io";

const routesConfig = [
  {
    id: "app",
    title: "Dashboard",
    messageId: "sidebar.application",
    icon: <HomeOutlined />,
    type: "group",
    url: "/dashboards",
    children: [
      {
        id: "dashboard",
        title: "Dashboard",
        messageId: "sidebar.app.dashboard.dashboard",
        type: "item",
        permittedRole: [RoutePermittedRole.User, RoutePermittedRole.Admin],
        icon: <RiHome2Line />,
        url: "/dashboards/dashboard",
      },
    ],
  },
  {
    id: "senior-admin",
    title: "Senior Admin",
    messageId: "sidebar.superAdmin",
    type: "group",
    icon: <GrUserAdmin />,
    children: [
      {
        id: "admin",
        title: "Admin",
        messageId: "sidebar.admin",
        type: "collapse",
        icon: <GrUserAdmin />,
        children: [
          {
            id: "user",
            title: "User",
            messageId: "sidebar.admin.user",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/admin/user",
          },
          {
            id: "role",
            title: "Role",
            messageId: "sidebar.admin.role",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/admin/role",
          },
        ],
      },
      {
        id: "settings",
        title: "Settings",
        messageId: "sidebar.setting",
        icon: <IoSettingsOutline />,
        type: "collapse",
        url: "/bank-info",
        children: [
          {
            id: "bank-info",
            title: "Bank Info",
            messageId: "sidebar.setting.bank",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/bank-info/",
          },
          {
            id: "widgets",
            title: "Widgets",
            messageId: "sidebar.setting.industry",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/industry",
          },
        ],
      },
    ],
  },

  {
    id: "data",
    title: "Dữ liệu nền",
    messageId: "sidebar.data",
    icon: <BsDatabaseDash />,
    type: "group",
    url: "/data",
    children: [
      {
        id: "products",
        title: "Products",
        messageId: "sidebar.data.products",
        icon: <BsBox2 />,
        type: "collapse",
        url: "/products",
        children: [
          {
            id: "product-list",
            title: "Thông tin sản phẩm",
            messageId: "sidebar.data.productInfo",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/products/product-info",
          },
          {
            id: "product-unit",
            title: "Đơn vị tính",
            messageId: "sidebar.data.unitsInfo",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/products/unit",
          },
          {
            id: "product-stock",
            title: "Thông tin tồn kho",
            messageId: "sidebar.data.productStock",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/products/product-stock",
          },
          {
            id: "product-price",
            title: "Thông tin giá",
            messageId: "sidebar.data.productPriceInfo",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/products/price",
          },
        ],
      },
      {
        id: "training",
        title: "Training",
        messageId: "sidebar.data.training",
        icon: <BsBook />,
        type: "item",
        url: "/training",
      },
      {
        id: "campaign",
        title: "Campaign",
        messageId: "sidebar.data.campaign",
        icon: <BsLightning />,
        type: "item",
        url: "/campaign",
      },
      {
        id: "survey",
        title: "Survey",
        messageId: "sidebar.survey",
        icon: <AiOutlineUnorderedList />,
        type: "collapse",
        url: "",
        children: [
          {
            id: "survey-type",
            title: "Loại khảo sát",
            messageId: "sidebar.survey.type",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/survey-type",
          },
          {
            id: "survey-info",
            title: "Thông tin khảo sát",
            messageId: "sidebar.survey.info",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/survey-info",
          },
        ],
      },
      {
        id: "points",
        title: "Points",
        messageId: "sidebar.points",
        icon: <PiLeaf />,
        type: "collapse",
        url: "",
        children: [
          {
            id: "setting-points",
            title: "Cài đặt tích lũy điểm",
            messageId: "sidebar.setting.points",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/points",
          },
          {
            id: "setting-gifts",
            title: "Cài đặt quy đổi quà",
            messageId: "sidebar.setting.gifts",
            type: "item",
            permittedRole: [RoutePermittedRole.User],
            url: "/gifts",
          },
        ],
      },
        {
            id: "notification",
            title: "Notification",
            messageId: "sidebar.notifySetting",
            type: "collapse",
            icon: <IoIosNotificationsOutline />,
            children: [
                {
                    id: "notification-manual",
                    title: "Notification Manual",
                    messageId: "sidebar.notifyManual",
                    type: "item",
                    permittedRole: [RoutePermittedRole.User],
                    url: "/notification-manual",
                },
                {
                    id: "notification-history",
                    title: "Notification History",
                    messageId: "sidebar.notifyHistory",
                    type: "item",
                    permittedRole: [RoutePermittedRole.User],
                    url: "/notification-history",
                },
            ],
        },
    ],
  },
]
export default routesConfig
