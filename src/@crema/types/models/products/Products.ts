import { Status } from "@csm/constants/AppEnums";

export type ProductDataInterface = {
  id?: number | string;
  createdAt?: string;
  stockNumber?: string;
  name?: string;
  source?: string;
  SKU?: string;
  description?: string;
  price?: string;
  unit?: string;
  category?: string; // Category;
  subCategory?: string;
  note?: string;
  status?: Status;
  unitName?: string;
  unitCode?: string;
  img?: string;
};

export type ProductDetailInterface = {
  code: string;
  name: string;
  source: string;
  type: string;
  category: string;
  subCategory: string;
  unit: string;
  status: Status;
  packaging: string;
  ingredients: string;
  usageInstructions: string;
  storageInstructions: string;
  expiryDate: string;
  warningInfo: string;
  shippingInfo: string;
}
