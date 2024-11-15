export type RankingHistoryDataType = {
  serialNumber: string;
  customerCode: string;
  customerName: string;
  rankingType: string;
  salesCalculation: number;
  discountPercentage: number;
  recognitionDate: string;
  salesAtRecognition: number;
  lastOrderDate: string;
  downgradeMonths: number;
  downgradeTime: string;
  downgradeReason: string;
  status: string;
};

export const FAKE_RANKING_HISTORY_DATA: RankingHistoryDataType[] = [
  {
    serialNumber: "SN001",
    customerCode: "CUST001",
    customerName: "Nguyễn Văn A",
    rankingType: "Gold",
    salesCalculation: 5000000,
    discountPercentage: 10,
    recognitionDate: "2024-11-01",
    salesAtRecognition: 4800000,
    lastOrderDate: "2024-10-25",
    downgradeMonths: 3,
    downgradeTime: "2024-08-01",
    downgradeReason: "Low sales",
    status: "Active"
  },
  {
    serialNumber: "SN002",
    customerCode: "CUST002",
    customerName: "Trần Thị B",
    rankingType: "Silver",
    salesCalculation: 3000000,
    discountPercentage: 5,
    recognitionDate: "2024-11-05",
    salesAtRecognition: 2900000,
    lastOrderDate: "2024-09-20",
    downgradeMonths: 6,
    downgradeTime: "2024-05-01",
    downgradeReason: "Inactivity",
    status: "Pending"
  },
  {
    serialNumber: "SN003",
    customerCode: "CUST003",
    customerName: "Lê Minh C",
    rankingType: "Bronze",
    salesCalculation: 1500000,
    discountPercentage: 3,
    recognitionDate: "2024-11-10",
    salesAtRecognition: 1400000,
    lastOrderDate: "2024-10-15",
    downgradeMonths: 12,
    downgradeTime: "2024-01-01",
    downgradeReason: "Low frequency",
    status: "Inactive"
  },
  {
    serialNumber: "SN004",
    customerCode: "CUST004",
    customerName: "Phạm Quốc D",
    rankingType: "Gold",
    salesCalculation: 7000000,
    discountPercentage: 15,
    recognitionDate: "2024-11-12",
    salesAtRecognition: 6800000,
    lastOrderDate: "2024-10-05",
    downgradeMonths: 2,
    downgradeTime: "2024-09-01",
    downgradeReason: "Seasonal",
    status: "Active"
  }
];
