import { SaleOrderDataType, SaleOrderDataTypeInterface } from "@csm/types/OrderHistory";
import useCommonGetList from "../useCommonGetList";
import { getFormattedDate } from "@crema/helpers/DateHelper";

export const useOrderHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    loading,
    data: orderHistories,
    total: orderHistoriesCount,
    page
  } = useCommonGetList<SaleOrderDataType, SaleOrderDataTypeInterface>({
    url: "/sale-orders",
    mapData: (item) => ({
      orderDate: getFormattedDate(item.sale_order_date, "DD/MM/YYYY"),
      transactionCode: item.id,
      orderCode: item.sale_order_no,
      customerCode: item.account_id,
      customerName: item.account_name,
      customerPhone: item.phone,
      deliveryAddress: item.billing_address,
      orderType: item.currency_type,
      orderStatus: item.status,
      paymentStatus: item.pay_status,
      totalOrderAmount: item.total_summary,
      orderDiscount: item.total_summary,
      amountPaid: item.total_summary,
      totalPayment: item.total_summary,
      orderCreator: item.sale_order_name,
      products: item.sale_order_product_mappings.map((product) => ({
        productName: product.product_name,
        quantity: product.amount,
        unit: product.usage_unit,
        unitPrice: product.usage_unit_price,
        totalPrice: product.total_oc
      }))
    }),
    permittedRole
  });

  const onPageChange = () => {

  }

  return {
    loading,
    orderHistories,
    orderHistoriesCount,
    page,
    onPageChange
  };
};
