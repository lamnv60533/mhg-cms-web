import messageVi from "@crema/services/localization/locales/vi_VN.json";
import { createIntl, createIntlCache } from "react-intl";

const cache = createIntlCache();
const intl = createIntl({ locale: "vi-VN", messages: messageVi }, cache);

export enum Status {
  active = "ACTIVE",
  inactive = "INACTIVE",
  success = "SUCCESS",
  failed = "FAILED",
  unknown = ""
}

export enum ProductTag {
  hot = "hot",
  new = "new"
}

export enum ProductType {
  chaCa = "Chả cá",
  gaRan = "Gà rán",
  nuocSot = "Nước sốt",
  phuKien = "Phụ kiện"
}
export enum Gender {
  male = "MALE",
  female = "FEMALE"
}

export enum QuestionEnum {
  SINGLE_CHOICE = "SINGLE_CHOICE",
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  SHORT_ANSWER = "SHORT_ANSWER",
  GET_PICTURE = "GET_PICTURE",
  SINGLE_CHOICE_IMAGE = "SINGLE_CHOICE_IMAGE"
}

export const mapStatus = {
  [Status.active]: {
    text: intl.formatMessage({ id: "common.active" }),
    color: "#0A8A30",
    oposite: Status.inactive
  },
  [Status.active.toLocaleLowerCase()]: {
    text: intl.formatMessage({ id: "common.active" }),
    color: "#0A8A30",
    oposite: Status.inactive
  },
  ["true"]: {
    text: intl.formatMessage({ id: "common.active" }),
    color: "#0A8A30",
    oposite: Status.inactive
  },
  [Status.inactive]: {
    text: intl.formatMessage({ id: "common.inactive" }),
    color: "#F35F4C",
    oposite: Status.active
  },
  [Status.inactive.toLocaleLowerCase()]: {
    text: intl.formatMessage({ id: "common.inactive" }),
    color: "#F35F4C",
    oposite: Status.active
  },
  ["false"]: {
    text: intl.formatMessage({ id: "common.inactive" }),
    color: "#F35F4C",
    oposite: Status.active
  },
  [Status.success]: {
    text: intl.formatMessage({ id: "common.success" }),
    color: "#0A8A30",
    oposite: Status.failed
  },
  [Status.failed]: {
    text: intl.formatMessage({ id: "common.failed" }),
    color: "#F35F4C",
    oposite: Status.success
  }
};

export const CampaignProcessStatus = {
  ALL: "ALL",
  INPROCESS: "INPROCESS",
  INCOMMING: "INCOMING",
  NOT_STARTED: "NOT_STARTED",
  COMPLETED: "COMPLETED"
};

export const GenderStatus = {
  [Gender.male.toString()]: intl.formatMessage({ id: "common.male" }),
  [Gender.female.toString()]: intl.formatMessage({ id: "common.female" })
};

export enum UserTab {
  User,
  MoreInfo,
  RoleAssign,
  CustomerCategoryAssign,
  Notify
}

export enum ScreenNameMap {
  "campaigns" = "sidebar.data.campaign",
  "bank" = "sidebar.setting.bank",
  "address-book" = "common.address",
  "gift-redemption" = "sidebar.setting.gifts",
  "category" = "product.category",
  "customer" = "sidebar.ecommerce.customers",
  "image" = "notify.image",
  "kind-survey" = "survey.create.surveyKind",
  "notification-master" = "common.notifications",
  "points" = "sidebar.points",
  "products" = "sidebar.ecommerce.products",
  "role" = "sidebar.admin.role",
  "sale" = "dashboard.sales",
  "sub" = "common.subscribers",
  "sub-category" = "table.productList.subCategory",
  "training" = "sidebar.data.training",
  "unit" = "table.productList.unit",
  "master-user" = "master-user",
  "notification-user-config" = "notification-user-config",
  "permission" = "permission",
  "points-histories" = "points-histories",
  "points-master" = "points-master",
  "questions" = "questions",
  "ranking" = "ranking",
  "ranking-master" = "ranking-master",
  "role-group" = "role-group",
  "sale-orders" = "sale-orders",
  "sale-order-product-mappings" = "sale-order-product-mappings",
  "users" = "sidebar.admin.users",
  "surveys" = "surveys",
  "tenant" = "tenant",
  "banner" = "banner",
  "ranking-rule" = "ranking-rule",
  "notification-history" = "notification-history",
  "gift-redemption-history" = "gift-redemption-history"
}

export const TagTraining = [
  { value: "product", label: "Sản phẩm" },
  { value: "progress", label: "Quy trình" },
  { value: "prepare", label: "Cách chế biến" }
];

export enum NotificationType {
  OrderCreatedEvent = "OrderCreatedEvent",
  BirthdayEvent = "BirthdayEvent",
  RankingUpEvent = "RankingUpEvent",
  SystemEvent = "SystemEvent",
  CampaignEvent = "CampaignEvent",
  TrainingEvent = "TrainingEvent",
  MarketingEvent = "MarketingEvent"
}
