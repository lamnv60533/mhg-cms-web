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
  unit?: string | number;
  category?: string; // Category;
  subCategory?: string;
  note?: string;
  status?: Status;
  unitName?: string;
  unitCode?: string;
  img?: string;
  imagesList?: string[];
  packaging?: string;
  ingredients?: string;
  usageInstructions?: string;
  storageInstructions?: string;
  expiryDate?: string;
  warningInfo?: string;
  shippingInfo?: string;
  type?: string;
};
