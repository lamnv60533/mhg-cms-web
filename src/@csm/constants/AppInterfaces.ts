import { Dayjs } from "dayjs";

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
  categories: Category[];
}
export interface Category {
  group: string;
  label: string;
  value: string;
}
export interface Customer {
  label: string;
  value: string;
}

export interface RoleAssign {
  role?: string;
  description?: string;
  isAssigned: boolean;
}

export interface SubCategory {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
}

export interface TrainingItem {
  id: string;
  name: string;
  target: string;
  object_train: string;
  content_train: string;
  status_train: boolean;
  form_train: string;
  link_thumbnail?: string;
  link_URL: string;
  sub_categories?: SubCategory[];
  subsidiary_bank?: string[];
}

