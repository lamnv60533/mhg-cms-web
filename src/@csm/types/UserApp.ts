import {
  NotificationMasterItem,
  subCategories,
  CategoryAssign
} from "@csm/constants/AppInterfaces.ts";
import { Status } from "@csm/constants/AppEnums.ts";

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
  role: string;
  status: string;
  creator: string;
  creationDate: string;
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
};

export type BannerList = {
  name: string;
  categories: string;
  url: string;
  status: Status;
  images?: string;
  created_at?: string;
  kindFile?: string;
  size?: string;
};

export type BannerForm = {
  id?: string;
  name: string;
  screen_name: string;
  sub_categories: CategoryAssign[];
  link_url: string;
  status: Status;
  images?: string;
  created_at?: string;
  start_date: string;
  end_date: string;
  imageLink: string;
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
  sub_categories?: subCategories[];
};
