export type ProductDataInterface = {
  id?: number;
  createdAt?: string;
  stockNumber?: string;
  name?: string;
  SKU?: string;
  description?: string;
  price?: string;
  unit?: string;
  category?: Category;
  subCategory?: string;
  note?: string;
};

export enum Category {
  BanhMi,
  Ga,
}
