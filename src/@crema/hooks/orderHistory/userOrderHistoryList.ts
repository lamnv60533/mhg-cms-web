import { FAKE_ORDER_DATA, OrderHistoryDataType } from "@csm/types/OrderHistory";
import { useSignal } from "@preact/signals-react";
import { useEffect, useState } from "react";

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
