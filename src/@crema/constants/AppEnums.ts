export enum ThemeStyle {
  MODERN = "modern",
  STANDARD = "standard"
}

export enum ThemeStyleRadius {
  MODERN = 30,
  STANDARD = 16
}

export enum ThemeMode {
  LIGHT = "light",
  DARK = "dark"
}

export enum LayoutType {
  FULL_WIDTH = "full-width",
  BOXED = "boxed",
  FRAMED = "framed"
}

export enum MenuStyle {
  DEFAULT = "default",
  STANDARD = "standard",
  ROUNDED = "rounded",
  ROUNDED_REVERSE = "rounded-reverse",
  CURVED_MENU = "curved-menu"
}

export enum LayoutDirection {
  RTL = "rtl",
  LTR = "ltr"
}

export enum NavStyle {
  DEFAULT = "default",
  BIT_BUCKET = "bit_bucket",
  STANDARD = "standard",
  DRAWER = "drawer",
  MINI = "mini",
  MINI_SIDEBAR_TOGGLE = "mini-sidebar-toggle",
  HEADER_USER = "user-header",
  HEADER_USER_MINI = "user-mini-header",
  H_DEFAULT = "h-default",
  HOR_HEADER_FIXED = "hor-header-fixed",
  HOR_DARK_LAYOUT = "hor-dark-layout"
}

export enum FooterType {
  FIXED = "fixed",
  FLUID = "fluid"
}

export enum HeaderType {
  FLUID = "fluid",
  FIXED = "fixed"
}

export enum RouteTransition {
  NONE = "none",
  SLIDE_LEFT = "slideLeft",
  SLIDE_RIGHT = "slideRight",
  SLIDE_UP = "slideUp",
  SLIDE_DOWN = "slideDown"
}

export enum Fonts {
  LIGHT = "300",
  REGULAR = "400",
  MEDIUM = "500",
  SEMI_BOLD = "600",
  BOLD = "700"
}

export enum AuthType {
  FIREBASE = "firebase",
  AWS_COGNITO = "aws_cognito",
  AUTH0 = "auth0",
  JWT_AUTH = "jwt_auth"
}

export enum MessageType {
  MEDIA = 1,
  TEXT = 2
}

export enum RoutePermittedRole {
  Guest = "guest",
  Campaign = "campaigns-read",
  Bank = "banks-read",
  AddressBook = "address-book-read",
  GiftRedemption = "gift-redemption-read",
  Category = "category-read",
  Customer = "customer-read",
  Image = "image-read",
  KindSurvey = "kind-survey-read",
  MasterUser = "master-user-read",
  NotificationMaster = "notification-master-read",
  NotificationHistory = "notification-history-read",
  NotificationUserConfig = "notification-user-config-read",
  Permission = "permission-read",
  Points = "points-read",
  PointsHistories = "points-histories-read",
  PointsMaster = "points-master-read",
  Products = "products-read",
  Questions = "questions-read",
  RankingMaster = "ranking-master-read",
  Role = "role-read",
  RoleGroup = "role-group-read",
  SaleOrders = "sale-orders-read",
  SaleOrderProductMappings = "sale-order-product-mappings-read",
  SubCategory = "sub-category-read",
  Surveys = "surveys-read",
  Tenant = "tenant-read",
  Training = "training-read",
  Unit = "unit-read",
  Users = "users-read",
  Banner = "banner-read",
  RankingClassify = "ranking-read"
}

export enum RoutePermittedRoleWrite {
  Campaign = "campaigns-write",
  Bank = "banks-write",
  AddressBook = "address-book-write",
  GiftRedemption = "gift-redemption-write",
  Category = "category-write",
  Customer = "customer-write",
  Image = "image-write",
  KindSurvey = "kind-survey-write",
  MasterUser = "master-user-write",
  NotificationMaster = "notification-master-write",
  NotificationHistory = "notification-history-write",
  NotificationUserConfig = "notification-user-config-write",
  Permission = "permission-write",
  Points = "points-write",
  PointsHistories = "points-histories-write",
  PointsMaster = "points-master-write",
  Products = "products-write",
  Questions = "questions-write",
  RankingMaster = "ranking-master-write",
  Role = "role-write",
  RoleGroup = "role-group-write",
  SaleOrders = "sale-orders-write",
  SaleOrderProductMappings = "sale-order-product-mappings-write",
  SubCategory = "sub-category-write",
  Surveys = "surveys-write",
  Tenant = "tenant-write",
  Training = "training-write",
  Unit = "unit-write",
  Users = "users-write",
  Banner = "banner-write",
  RankingClassify = "ranking-write"
}

export enum RoutePermittedRoleExport {
  Campaign = "campaigns-export",
  Bank = "banks-export",
  AddressBook = "address-book-export",
  GiftRedemption = "gift-redemption-export",
  Category = "category-export",
  Customer = "customer-export",
  Image = "image-export",
  KindSurvey = "kind-survey-export",
  MasterUser = "master-user-export",
  NotificationMaster = "notification-master-export",
  NotificationHistory = "notification-history-export",
  NotificationUserConfig = "notification-user-config-export",
  Permission = "permission-export",
  Points = "points-export",
  PointsHistories = "points-histories-export",
  PointsMaster = "points-master-export",
  Products = "products-export",
  Questions = "questions-export",
  RankingMaster = "ranking-master-export",
  Role = "role-export",
  RoleGroup = "role-group-export",
  SaleOrders = "sale-orders-export",
  SaleOrderProductMappings = "sale-order-product-mappings-export",
  SubCategory = "sub-category-export",
  Surveys = "surveys-export",
  Tenant = "tenant-export",
  Training = "training-export",
  Unit = "unit-export",
  Users = "users-export",
  Banner = "banner-export",
  RankingClassify = "ranking-export"
}

export enum RoutePermittedRoleDelete {
  Campaign = "campaigns-delete",
  Bank = "banks-delete",
  AddressBook = "address-book-delete",
  GiftRedemption = "gift-redemption-delete",
  Category = "category-delete",
  Customer = "customer-delete",
  Image = "image-delete",
  KindSurvey = "kind-survey-delete",
  MasterUser = "master-user-delete",
  NotificationMaster = "notification-master-delete",
  NotificationHistory = "notification-history-delete",
  NotificationUserConfig = "notification-user-config-delete",
  Permission = "permission-delete",
  Points = "points-delete",
  PointsHistories = "points-histories-delete",
  PointsMaster = "points-master-delete",
  Products = "products-delete",
  Questions = "questions-delete",
  RankingMaster = "ranking-master-delete",
  Role = "role-delete",
  RoleGroup = "role-group-delete",
  SaleOrders = "sale-orders-delete",
  SaleOrderProductMappings = "sale-order-product-mappings-delete",
  SubCategory = "sub-category-delete",
  Surveys = "surveys-delete",
  Tenant = "tenant-delete",
  Training = "training-delete",
  Unit = "unit-delete",
  Users = "users-delete",
  Banner = "banner-delete",
  RankingClassify = "ranking-delete"
}

export enum TrainingType {
  ONLINE = "online"
}
