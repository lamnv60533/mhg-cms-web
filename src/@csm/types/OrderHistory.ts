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