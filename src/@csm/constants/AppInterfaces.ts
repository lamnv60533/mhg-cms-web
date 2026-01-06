import { Category } from "@crema/hooks/useInit";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { Dayjs } from "dayjs";
import { Status } from "./AppEnums";

export interface UserForm {
  lastName: string;
  firstName: string;
  userName: string;
  phone: string;
  password: string;
  passwordConfirm: string;
  status: string;
  forceChangePassword: boolean;
}

export interface MoreInfo {
  email: string;
  gender: string;
  birthday: Dayjs | null;
  website: string;
  note: string;
}

export interface RoleAssignForm {
  roles: RoleAssign[];
}

export interface CustomerCategoryAssignForm {
  customerIds: Customer[];
  categories: CategoryAssign[];
}
export interface CategoryAssign {
  group: string;
  label: string;
  value: number;
}
export interface Customer {
  label: string;
  value: string;
}

export interface RoleAssign {
  id?: string;
  role?: string;
  description?: string;
  isAssigned: boolean;
}

export interface SubCategory {
  id?: number | string;
  async_id?: string;
  name?: string;
  created_by?: string;
  created_date?: string;
}

export interface TrainingItem {
  id: string;
  name?: string;
  target?: string;
  object_train?: string;
  content?: string;
  status?: Status;
  form_train?: string;
  link_thumbnail?: string;
  link_URL?: string;
  sub_categories?: SubCategory[];
  subsidiary_bank?: string[];
  tag?: string[];
}

export interface ProductItem {
  id: string;
  async_id: string;
  conversion_rate: number;
  created_by: string;
  created_date: string;
  customer_type: string;
  description: string;
  form_layout_id: number;
  form_layout_name: string;
  image_url: string;
  inactive: boolean;
  is_deleted: boolean;
  is_follow_serial_number: boolean;
  is_hidden: boolean;
  is_public: boolean;
  is_use_tax: boolean;
  label: string;
  layout_order_id: number;
  modified_by: string;
  modified_date: string;
  organization_unit_id: number;
  owner_id: number;
  owner_name: string;
  price_after_tax: boolean;
  product_code: string;
  product_name: string;
  product_properties: string;
  purchased_price: number;
  quantity_demanded: number;
  quantity_instock: number;
  quantity_ordered: number;
  tax_id_text: string;
  taxable: boolean;
  unit: UnitItem;
  unit_cost: number;
  unit_price: number;
  unit_price1: number;
  unit_price2: number;
  unit_price_fixed: number;
  usage_unit_id_text: string;
  vendor_name_id: number;
  version_support: string;
  status: Status;
  categoryId: number;
  subCategoryId: number;
  category: Category;
  subCategory: SubCategory;
  image: any[];
  warning_info?: string;
  preservation_info?: string;
  packing_info?: string;
  expired_date?: string;
  shipping_info?: string;
  product_usage?: string;
  ingredient?: string;
  images: any[];
  product_category?: string;
  tag?: string[];
}

export interface UnitItem {
  id?: number;
  name?: string;
  code?: string;
  created_by?: string;
  created_at?: string;
  description?: string;
}

export interface BaseListResponse<T> {
  data?: { items: T[]; total: number; item?: T[] };
  statusCode?: number;
}
export interface BaseResponse<T> {
  data?: T;
  statusCode?: number;
}

export interface CampaignItem {
  id: string;
  name: string;
  descriptions: string;
  start_date: string;
  end_date: string;
  is_schedule: boolean;
  created_at: string;
  updated_at: string;
  modify_at: string;
  modify_by: string;
  scheduled_at: string;
  point_amount: string | number;
  type: string;
  custom_fields: any;
  surveyId:
    | string
    | {
        id: string;
      };
  trainingId:
    | string
    | {
        id: string;
      };
  subCategoryId?: SubCategory[];
  survey?: SurveyInfoTable;
  training?: TrainingItem;
  subCategory?: SubCategory[];
  time?: string;
  status?: Status;
  sub_categories?: (string | number)[];
  content?: string;
}

export interface CampaignItemRequest {
  id: string;
  name: string;
  descriptions: string;
  start_date: string;
  end_date: string;
  is_schedule: boolean;
  created_at: string;
  updated_at: string;
  modify_at: string;
  modify_by: string;
  scheduled_at: string;
  point_amount: string | number;
  type: number;
  custom_fields: any;
  surveyId: SurveyInfoTable;
  trainingId: TrainingItem;
  subCategoryId: SubCategory | null;
  survey?: SurveyInfoTable;
  training?: TrainingItem;
  SubCategory?: SubCategory | null;
  time?: string;
  status?: Status;
  sub_categories?: SubCategory[];
}

export interface CustomerItem {
  id: string;
  is_deleted: boolean;
  account_name: string;
  account_number: string;
  account_type_name: string;
  async_id: string;
  billing_address: string;
  billing_country: string;
  billing_district: string;
  billing_province: string;
  billing_street: string;
  billing_ward: string;
  created_by: string;
  created_date: string;
  form_layout_id: number;
  form_layout_name: string;
  is_personal: boolean;
  is_public: boolean;
  modified_by: string;
  modified_date: string;
  office_tel: string;
  organization_unit_id: number;
  organization_unit_name: string;
  owner_id: number;
  owner_name: string;
  shipping_address: string;
  shipping_country: string;
  shipping_district: string;
  shipping_province: string;
  shipping_street: string;
  shipping_ward: string;
  zalo_id: string;
  description: string;
  pointsId: string;
  sale_ordersId: string;
  sale_orders: string;
  points: string;
}

export interface LocationItem {
  country_code?: string;
  grand_placeName?: string;
  id?: number;
  location_code?: string;
  name?: string;
  name_en?: string;
  parent_placeName?: string;
  place_address?: string;
  postal_code?: string;
  region_type?: number;
}

export interface NotificationMasterItem {
  id?: string;
  notificationMasterId?: string;
  notificationMaster?: {
    createdAt: string;
    id: string;
    is_active: string;
    name: string;
    updatedAt: string;
  };
  name?: string;
  value?: string;
  label?: string;
  is_active?: boolean;
  isActive?: boolean;
}

export interface subCategories {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
  categoryId: number;
  campainsId: number;
  category: {
    id: number;
    async_id: string;
    name: string;
    created_by: string;
    created_date: string;
  };
}

// Campaign Attempts interfaces
export interface CampaignAttemptAnswer {
  id: string;
  name: string;
  answers: string[];
  correct_answers: string[];
}

export interface CampaignAttemptItem {
  user_id: string;
  user_name: string;
  user_telephone: string;
  attempt_type: string;
  attempt_date: string;
  points_earned: number | null;
  survey_result_id: string;
  answers: CampaignAttemptAnswer[];
}

export interface CampaignAttemptsResponse {
  items: CampaignAttemptItem[];
  total: number;
  campaign_id: string;
  campaign_name: string;
}
