export type PointHistoryDataType = {
  serialNumber?: string;
  accumulationType?: string;
  documentNumber?: string;
  recognitionDate: string;
  subIndustry: string;
  customerCode: string;
  customerName: string;
  convertedValue: string;
  convertedPoints: string;
  recognizedValue: string;
  recognizedPoints: string;
};

export enum AccumulationMethod {
  DISCOUNT_ON_TOTAL_ORDER = "DISCOUNT_ON_TOTAL_ORDER",
  BY_CAMPAIGN = "BY_CAMPAIGN",
  REDEEM = "REDEEM"
}

export const accumulationMethodOption = [
  {
    label: "Đơn hàng",
    value: AccumulationMethod.DISCOUNT_ON_TOTAL_ORDER
  },
  {
    label: "Chiến dịch",
    value: AccumulationMethod.BY_CAMPAIGN
  },
  {
    label: "Quy đổi quà",
    value: AccumulationMethod.REDEEM
  }
];
