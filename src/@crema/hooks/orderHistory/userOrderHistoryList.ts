import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { OrderHistoryDataType } from "@csm/types/OrderHistory";
import { useSignal } from "@preact/signals-react";
import { useEffect, useState } from "react";

const FAKE_ORDER_DATA: OrderHistoryDataType[] = [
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

export const useOrderHistoryList = ({
    permittedRole
  }: {
    permittedRole?: string[] | string;
  } = {}) => {

        // const {
    //   loading,
    //   data: orderHistories,
    //   total: orderHistoriesCount,
    //   page
    // } = useCommonGetList<OrderHistoryDataType>({
    //   url: "/order-histories",
    //   mapData: (item) => ({
    //     serialNumber: item.serialNumber,
    //     orderDate: item.orderDate,
    //     transactionCode: item.transactionCode,
    //     orderCode: item.orderCode,
    //     customerCode: item.customerCode,
    //     customerName: item.customerName,
    //     customerPhone: item.customerPhone,
    //     deliveryAddress: item.deliveryAddress,
    //     orderType: item.orderType,
    //     orderStatus: item.orderStatus,
    //     paymentStatus: item.paymentStatus,
    //     totalOrderAmount: item.totalOrderAmount,
    //     orderDiscount: item.orderDiscount,
    //     amountPaid: item.amountPaid,
    //     totalPayment: item.totalPayment,
    //     orderCreator: item.orderCreator,
    //     products: item.products.map(product => ({
    //       productName: product.productName,
    //       quantity: product.quantity,
    //       unit: product.unit,
    //       unitPrice: product.unitPrice,
    //       totalPrice: product.totalPrice
    //     }))
    //   }),
    //   permittedRole
    // });

    const [loading, setLoading] = useState(true);
    const [orderHistories, setOrderHistories] = useState<OrderHistoryDataType[]>([]);
    const [orderHistoriesCount, setOrderHistoriesCount] = useState(0);
    const page = useSignal(0);
  
    useEffect(() => {
      setTimeout(() => {
        setOrderHistories(FAKE_ORDER_DATA);
        setOrderHistoriesCount(FAKE_ORDER_DATA.length);
        setLoading(false);
      }, 1000);
    }, []);

    const onPageChange = (event: any, value: number) => {
        page.value = value;
      };
  
    return {
      loading,
      orderHistories,
      orderHistoriesCount,
      page,
      onPageChange
    };
  };
