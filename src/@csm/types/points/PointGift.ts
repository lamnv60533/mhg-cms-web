import { Status } from "@csm/constants/AppEnums";
import { SubCategory } from "@csm/constants/AppInterfaces";
import { RankingClassifyType } from "../Ranking";

export type GiftTable = {
  id?: string;
  name: string;
  code: string;
  numberConvert: number | string;
  unitConvert: string;
  pointConvert: number | string;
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
  ranking?: string;
  product_category?: string[];
  location?: string[];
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
  sub_category?: SubCategory[];
  min_order_amount: string;
  ranking_id: string | number;
  ranking?: RankingClassifyType;
  product_properties?: string[];
  location?: string[];
};
