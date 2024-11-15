export type GiftHistoryDataType = {
    serialNumber: string;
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

export const FAKE_GIFT_HISTORY_DATA: GiftHistoryDataType[] = [
    {
        serialNumber: "001",
        documentNumber: "DOC001",
        recognitionDate: "2024-11-01",
        customerCode: "CUST001",
        customerName: "Nguyễn Văn A",
        productCode: "PROD001",
        productName: "Sản phẩm A",
        convertedQuantity: 10,
        convertedUnit: "kg",
        convertedPoints: 100
    },
    {
        serialNumber: "002",
        documentNumber: "DOC002",
        recognitionDate: "2024-11-05",
        customerCode: "CUST002",
        customerName: "Trần Thị B",
        productCode: "PROD002",
        productName: "Sản phẩm B",
        convertedQuantity: 5,
        convertedUnit: "kg",
        convertedPoints: 50
    },
    {
        serialNumber: "003",
        documentNumber: "DOC003",
        recognitionDate: "2024-11-10",
        customerCode: "CUST003",
        customerName: "Lê Minh C",
        productCode: "PROD003",
        productName: "Sản phẩm C",
        convertedQuantity: 7,
        convertedUnit: "lít",
        convertedPoints: 70
    },
    {
        serialNumber: "004",
        documentNumber: "DOC004",
        recognitionDate: "2024-11-12",
        customerCode: "CUST004",
        customerName: "Phạm Quốc D",
        productCode: "PROD004",
        productName: "Sản phẩm D",
        convertedQuantity: 3,
        convertedUnit: "gói",
        convertedPoints: 30
    }
];
