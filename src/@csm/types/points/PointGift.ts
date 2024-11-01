import { Status } from "@csm/constants/AppEnums";

export type GiftTable = {
  id?: string;
  name: string;
  code: string;
  numberConvert: number;
  unitConvert: string;
  pointConvert: number;
  industry: string;
  subIndustry: string;
  status: Status;
  productsId?: string;
  unitId?: string;
  img?: string;
};

export type PointsTable = {
  id?: string;
  title: string;
  present: string;
  dateFrom: string;
  dateTo: string;
  subIndustry: string | number;
  money: string;
  point: string;
  status: Status;
  method?: string;
};
export type PointsTableRequest = {
  id: string;
  title: string;
  accumulation_method: string;
  start_date: string;
  end_date: string;
  price: string;
  point_amount: string;
  status: Status;
  subCategoryId: number;
  descriptions: string;
};
