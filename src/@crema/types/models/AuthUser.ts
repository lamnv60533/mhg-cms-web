import { RoleDataType } from "@csm/types/UserApp";

export type AuthUserType = {
  id?: number | string;
  displayName?: string;
  userName?: string;
  email?: string;
  photoURL?: string;
  token?: string;
  role?: string[] | string;
  roleData?: RoleDataType[];
};
