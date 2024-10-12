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
