export type PointHistoryDataType = {
  serialNumber?: string;
  accumulationType: string;
  documentNumber: string;
  recognitionDate: string;
  subIndustry: string;
  customerCode: string;
  customerName: string;
  convertedValue: string;
  convertedPoints: string;
  recognizedValue: string;
  recognizedPoints: string;
};

export const accumulationMethodOption = [
  {
    label: "Đơn hàng",
    value: "DISCOUNT_ON_TOTAL_ORDER"
  },
  {
    label: "Chiến dịch đào tạo",
    value: "BY_CAMPAIGN"
  },
  {
    label: "Chiến dịch khảo sát",
    value: "REDEEM"
  }
];

export const accumulationMethodMap = {
  DISCOUNT_ON_TOTAL_ORDER: "Đơn hàng",
  BY_CAMPAIGN: "Chiến dịch đào tạo",
  REDEEM: "Chiến dịch khảo sát",
};


