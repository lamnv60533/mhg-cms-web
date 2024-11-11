import { Status } from "@csm/constants/AppEnums";

export type BankData = {
  id?: string;
  bank?: string;
  accountNumber?: string;
  accountName?: string;
  status?: string;
  note?: string;
};
export type BankInfoRequest = {
  id?: string;
  name?: string;
  status?: Status;
  descriptions?: string;
  account_number?: string;
  account_name?: string;
  bank?: string;
  logo_url?: string;
};
