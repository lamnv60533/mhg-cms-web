import { Status } from "@csm/constants/AppEnums";

export type RankingHistoryDataType = {
  serialNumber: string;
  customerCode: string;
  customerName: string;
  rankingType: string;
  salesCalculation: string;
  discountPercentage: number;
  recognitionDate: string;
  salesAtRecognition: string;
  lastOrderDate: string;
  downgradeMonths: number;
  downgradeTime: string;
  downgradeReason: string;
  status: string;
};

export const rankingTypeOption = [
  {
    label: "Gold",
    value: "gold"
  },
  {
    label: "Silver",
    value: "silver"
  },
  {
    label: "Bronze",
    value: "bronze"
  }
];

export const rankingStatusOption = [
  {
    label: "Đang sử dụng",
    value: Status.active
  },
  {
    label: "Đã kết thúc",
    value: Status.inactive
  }
];

export const FAKE_RANKING_HISTORY_DATA: RankingHistoryDataType[] = [
  {
    serialNumber: "1",
    customerCode: "CUST001",
    customerName: "Nguyễn Văn A",
    rankingType: "Gold",
    salesCalculation: "6,800,000",
    discountPercentage: 10,
    recognitionDate: "2024-11-01",
    salesAtRecognition: "6,800,000",
    lastOrderDate: "2024-10-25",
    downgradeMonths: 3,
    downgradeTime: "2024-08-01",
    downgradeReason: "Low sales",
    status: "Đang sử dụng"
  },
  {
    serialNumber: "2",
    customerCode: "CUST002",
    customerName: "Trần Thị B",
    rankingType: "Silver",
    salesCalculation: "6,800,000",
    discountPercentage: 5,
    recognitionDate: "2024-11-05",
    salesAtRecognition: "6,800,000",
    lastOrderDate: "2024-09-20",
    downgradeMonths: 6,
    downgradeTime: "2024-05-01",
    downgradeReason: "Inactivity",
    status: "Đang sử dụng"
  },
  {
    serialNumber: "3",
    customerCode: "CUST003",
    customerName: "Lê Minh C",
    rankingType: "Bronze",
    salesCalculation: "6,800,000",
    discountPercentage: 3,
    recognitionDate: "2024-11-10",
    salesAtRecognition: "6,800,000",
    lastOrderDate: "2024-10-15",
    downgradeMonths: 12,
    downgradeTime: "2024-01-01",
    downgradeReason: "Low frequency",
    status: "Đang sử dụng"
  },
  {
    serialNumber: "4",
    customerCode: "CUST004",
    customerName: "Phạm Quốc D",
    rankingType: "Gold",
    salesCalculation: "7,000,000",
    discountPercentage: 15,
    recognitionDate: "2024-11-12",
    salesAtRecognition: "6,800,000",
    lastOrderDate: "2024-10-05",
    downgradeMonths: 2,
    downgradeTime: "2024-09-01",
    downgradeReason: "Seasonal",
    status: "Đã kết thúc"
  }
];
