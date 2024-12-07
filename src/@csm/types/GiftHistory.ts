import {
  SaleOrderDataType,
  SaleOrderProductMappingDataType
} from "./OrderHistory";
import { UserDataType } from "./UserApp";

export type GiftRedemptionDataTypeInterface = {
  serialNumber?: string;
  documentNumber: string;
  recognitionDate: string;
  customerCode: string;
  customerName: string;
  productCode: string;
  productName: string;
  convertedQuantity: number;
  convertedUnit: string;
  convertedPoints: number;
};

export type GiftRedemptionDataType = {
  sale_order: SaleOrderDataType;
  modified_date: string;
  user: UserDataType[];
  product: SaleOrderProductMappingDataType[];
  redemption_points: string;
  redemption_quantity: string;
};
