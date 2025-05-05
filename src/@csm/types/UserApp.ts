import { Status } from "@csm/constants/AppEnums.ts";
import {
  Customer,
  NotificationMasterItem,
  subCategories
} from "@csm/constants/AppInterfaces.ts";

export type BrandDataType = {
  id: number;
  name: string;
};

export type ProductColorsType = {
  BLUE: string;
  GREY: string;
  PARROT: string;
  LIGHT_PINK: string;
  PINK: string;
};

export type IdealForType = {
  id: number;
  name: string;
};

export type AddressesType = {
  id: number;
  name: string;
  mobile: string;
  addressLine: string;
  city: string;
  pin: string;
};

export type DiscountListType = {
  id: number;
  name: string;
};

export type ProductCartItemsType = {
  id: number;
  title: string;
  mrp: number;
  discount: string;
  brand?: number | string;
  image: string;
  count: number;
  createdAt?: string;
  description: string;
  price?: string;
  rating?: number;
  ideaFor?: number;
  color?: string;
  reviews?: number;
  inStock?: boolean;
  category?: number;
  SKU?: string;
  productInfo?: ProductInfoType[];
  productSpec?: ProductInfoType[];
  tag?: TagType[];
};

export type CartItemsType = {
  id: number;
  title: string;
  mrp: number;
  discount: string;
  brand?: number | string;
  image: string;
  count: number;
};

export type ProductDataType = {
  id: number;
  createdAt?: string;
  title: string;
  description: string;
  price?: string;
  mrp: number;
  discount: string;
  rating?: number;
  ideaFor?: number;
  brand?: number | string;
  color?: string;
  reviews?: number;
  image: FileType[];
  inStock?: boolean;
  category?: number;
  SKU?: string;
  productInfo?: ProductInfoType[];
  productSpec?: ProductInfoType[];
  tag?: TagType[];
};

export type RecentOrdersType = {
  id: string;
  customer: string;
  product: string;
  date: string;
  paymentType: string;
  price: string;
  status: string;
};

export type FilterDataType = {
  title: string;
  page?: string | number;
  brand: number[];
  ideaFor: number[];
  discount: number[];
  color: any[];
  rating: number[];
};

export type UserDataTypeInterface = {
  id?: string;
  fullName: string;
  userName: string;
  email: string;
  phoneNumber: string;
  birthDay: string;
  role?: string;
  status: string;
  creator: string;
  creationDate: string;
  customer?: string;
};

export type UserDataType = {
  id?: string;
  avatar?: string;
  email: string;
  password: string;
  device_arn: [string];
  role: RoleDataType[];
  ranking: string;
  created_by: string;
  created_at: string;
  surname: string;
  name: string;
  user_name: string;
  telephone_number: string;
  status: string;
  sex: string;
  date_of_birth: string;
  note: string;
  website: string;
  is_force_password_change: boolean;
  notification_user_config: NotificationMasterItem[];
  customer: {
    id: string;
    account_number?: string;
    account_name?: string;
  };
  ranking_id: number;
  subCategories: subCategories[];
};

export type RoleDataTypeInterface = {
  id?: string;
  roleName: string;
  name?: string;
  description?: string;
  roleDescription: string;
  role_list?: {
    path?: string;
    permission: {
      read: boolean;
      write: boolean;
      export: boolean;
    };
  };
  creator: string;
  creationDate: string;
};

export type RoleDataType = {
  id?: string;
  name?: string;
  description?: string;
  created_by?: string;
  created_at?: string;
  role_list?: RoleList[];
};

export type AddFunctionDataType = {
  id?: number;
  functionScreen: string;
  edit?: boolean;
  view?: boolean;
  export?: boolean;
};

export enum VIEW_TYPE {
  LIST = 1,
  GRID = 2
}

export type ProductInfoType = {
  id: number;
  title: string;
  desc: string;
};

export type TagType = {
  id: number;
  name: string;
};

export type FileType = Partial<File> & {
  preview?: string;
  path?: string;
  src?: string;
  id?: number;
};

export type RoleList = {
  version?: string;
  path: string;
  permission: {
    read: boolean;
    write: boolean;
    export: boolean;
    delete: boolean;
  };
};

export type UserInfoType = {
  surname: string;
  name: string;
  user_name: string;
  telephone_number: string;
  password: string;
  passwordConfirm: string;
  status: string;
  is_force_password_change?: boolean;
  ranking?: number;
};

export type BannerList = {
  id?: string;
  name: string;
  categories: string;
  link_url?: string;
  status: Status;
  image_url?: string;
  created_at?: string;
  image_extension?: string;
  image_size?: string;
  screen_name?: string;
};

export type BannerType = {
  id?: string;
  name?: string;
  screen_name?: string;
  link_url?: string;
  descriptions?: string;
  start_date?: string;
  end_date?: string;
  created_at?: string;
  updated_at?: string;
  modify_at?: string;
  modify_by?: string;
  scheduled_at?: string;
  status?: string;
  image_url?: string;
  image_extension?: string;
  image_size?: string;
  sub_categories?: subCategories[] | Customer[];
};

type Location = {
  ward: string[];
  district: string[];
  province: string[];
};

export type NotificationHistoryItem = {
  order?: number;
  title: string;
  id?: string;
  location?: Location;
  type?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  data?: string;
  notification_token?: string;
  failed_reason?: string;
  content?: string;
  notificationMaster?: {
    sub_categories?: subCategories[] | Customer[] | string;
  }[];
  sub_categories?: subCategories[] | Customer[] | string;
  summary_content?: string;
  province?: string;
  district?: string;
  ward?: string;
  timeSend: string;
  user?: UserDataType[] | string;
};

export type NotifyDataType = {
  id: number;
  title: string;
  location: Location;
  type: string;
  start_date: Date[];
  end_date: Date[];
  content: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  destination_url: string;
  summary_content: string;
  imageId: number;
  data: {
    image_url?: string;
  };
  is_start_now?: boolean;
  sub_categories?: subCategories[] | Customer[];
  notification_history?: NotificationHistoryItem[];
};

export type NotifyDataTypeInterface = {
  id?: number;
  title: string;
  content: string;
  province: string;
  // district: string;
  // ward: string;
  timeSend: string[];
  status: string;
  sub_categories?: string;
};

export type ProvinceType = {
  country_code: number;
  id: number;
  name: string;
  name_en: string;
  region_type: number;
  place_address: string;
  postal_code: string;
  location_code: string;
  parent_placeName: string;
  grand_placeName: string;
};

export type Area = {
  [key: string]: {
    [key: string]: string[];
  };
};

export type ProductProperties = {
  product_properties: string;
};
