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
  User = "user",
  Admin = "admin",
  Campaign = "campaigns",
  Bank = "banks",
  AddressBook = "address-book",
  GiftRedemption = "gift-redemption",
  Category = "category",
  Customer = "customer",
  Image = "image",
  KindSurvey = "kind-survey",
  MasterUser = "master-user",
  NotificationMaster = "notification-master",
  NotificationUserConfig = "notification-user-config",
  Permission = "permission",
  Points = "points",
  PointsHistories = "points-histories",
  PointsMaster = "points-master",
  Products = "products",
  Questions = "questions",
  RankingMaster = "ranking-master",
  Role = "role",
  RoleGroup = "role-group",
  SaleOrders = "sale-orders",
  SaleOrderProductMappings = "sale-order-product-mappings",
  SubCategory = "sub-category",
  Surveys = "surveys",
  Tenant = "tenant",
  Training = "training",
  Unit = "unit",
  Users = "users"
}

export enum TrainingType {
  ONLINE = "online"
}
