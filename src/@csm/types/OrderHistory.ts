export type OrderHistoryDataType = {
  serialNumber: string;
  orderDate: string;
  transactionCode: string;
  orderCode: string;
  customerCode: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  orderType: string;
  orderStatus: string;
  paymentStatus: string;
  totalOrderAmount: string;
  orderDiscount: string;
  amountPaid: string;
  totalPayment: string;
  orderCreator: string;
  products?: Product[];
};

export type Product = {
  productName: string;
  quantity: number;
  unit: string;
  unitPrice: string;
  totalPrice: string;
};

export const FAKE_ORDER_DATA: OrderHistoryDataType[] = [
  {
    serialNumber: "003",
    orderDate: "2024-11-04",
    transactionCode: "TX123458",
    orderCode: "ORD78912",
    customerCode: "CUST003",
    customerName: "Lê Minh C",
    customerPhone: "0912345678",
    deliveryAddress: "Số 789, Đường LMN, Quận 5, TP.HCM",
    orderType: "Online",
    orderStatus: "Đang xử lý",
    paymentStatus: "Đã thanh toán",
    totalOrderAmount: "80,000 VND",
    orderDiscount: "100,000 VND",
    amountPaid: "80,000 VND",
    totalPayment: "20,000 VND",
    orderCreator: "Admin",
    products: [
      {
        productName: "Sản phẩm 1",
        quantity: 1,
        unit: "Gói",
        unitPrice: "20,000 VND",
        totalPrice: "20,000 VND"
      },
      {
        productName: "Sản phẩm 2",
        quantity: 2,
        unit: "Gói",
        unitPrice: "30,000 VND",
        totalPrice: "60,000 VND"
      }
    ]
  },
  {
    serialNumber: "004",
    orderDate: "2024-11-03",
    transactionCode: "TX123459",
    orderCode: "ORD78913",
    customerCode: "CUST004",
    customerName: "Phan Thanh D",
    customerPhone: "0909876543",
    deliveryAddress: "Số 321, Đường PQR, Quận 7, TP.HCM",
    orderType: "In-store",
    orderStatus: "Đã giao",
    paymentStatus: "Chưa thanh toán",
    totalOrderAmount: "850,000 VND",
    orderDiscount: "120,000 VND",
    amountPaid: "730,000 VND",
    totalPayment: "730,000 VND",
    orderCreator: "Admin",
    products: [
      {
        productName: "Sản phẩm A",
        quantity: 3,
        unit: "Hộp",
        unitPrice: "50,000 VND",
        totalPrice: "150,000 VND"
      },
      {
        productName: "Sản phẩm B",
        quantity: 1,
        unit: "Cái",
        unitPrice: "200,000 VND",
        totalPrice: "200,000 VND"
      },
      {
        productName: "Sản phẩm C",
        quantity: 5,
        unit: "Chai",
        unitPrice: "30,000 VND",
        totalPrice: "150,000 VND"
      },
      {
        productName: "Sản phẩm D",
        quantity: 2,
        unit: "Cái",
        unitPrice: "100,000 VND",
        totalPrice: "200,000 VND"
      },
      {
        productName: "Sản phẩm E",
        quantity: 4,
        unit: "Gói",
        unitPrice: "25,000 VND",
        totalPrice: "100,000 VND"
      },
      {
        productName: "Sản phẩm F",
        quantity: 3,
        unit: "Cái",
        unitPrice: "50,000 VND",
        totalPrice: "150,000 VND"
      }
    ]
  }
];
