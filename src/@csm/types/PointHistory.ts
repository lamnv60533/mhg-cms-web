export type PointHistoryDataType = {
    serialNumber?: string;
    accumulationType: 'Points' | 'Cash';
    documentNumber: string;
    recognitionDate: string;
    subIndustry: string;
    customerCode: string;
    customerName: string;
    convertedValue: number;
    convertedPoints: number;
    recognizedValue: number;
    recognizedPoints: number;
  };
  
export const FAKE_POINT_HISTORY_DATA: PointHistoryDataType[] = [
    {
      serialNumber: "SN001",
      accumulationType: "Points",
      documentNumber: "DOC001",
      recognitionDate: "2024-11-01",
      subIndustry: "Retail",
      customerCode: "CUST001",
      customerName: "Nguyễn Văn A",
      convertedValue: 500000,
      convertedPoints: 1000,
      recognizedValue: 480000,
      recognizedPoints: 960
    },
    {
      serialNumber: "SN002",
      accumulationType: "Cash",
      documentNumber: "DOC002",
      recognitionDate: "2024-11-05",
      subIndustry: "E-commerce",
      customerCode: "CUST002",
      customerName: "Trần Thị B",
      convertedValue: 200000,
      convertedPoints: 400,
      recognizedValue: 180000,
      recognizedPoints: 360
    },
    {
      serialNumber: "SN003",
      accumulationType: "Points",
      documentNumber: "DOC003",
      recognitionDate: "2024-11-10",
      subIndustry: "Telecom",
      customerCode: "CUST003",
      customerName: "Lê Minh C",
      convertedValue: 800000,
      convertedPoints: 1600,
      recognizedValue: 760000,
      recognizedPoints: 1520
    },
    {
      serialNumber: "SN004",
      accumulationType: "Cash",
      documentNumber: "DOC004",
      recognitionDate: "2024-11-12",
      subIndustry: "Food & Beverage",
      customerCode: "CUST004",
      customerName: "Phạm Quốc D",
      convertedValue: 300000,
      convertedPoints: 600,
      recognizedValue: 280000,
      recognizedPoints: 560
    }
  ];
  