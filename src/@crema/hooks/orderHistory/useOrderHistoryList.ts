import { getFormattedDate } from "@crema/helpers/DateHelper";
import {
  SaleOrderDataType,
  SaleOrderDataTypeInterface
} from "@csm/types/OrderHistory";
import useCommonGetList from "../useCommonGetList";
import { useSignal } from "@preact/signals-react";

export const useOrderHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const queryParams = useSignal<{
    from_date: string | null;
    to_date: string | null;
    order_type: string;
    pay_status: string | null;
    delivery_status: string;
  }>({
    from_date: null,
    to_date: null,
    order_type: null,
    pay_status: null,
    delivery_status: null
  });
  const {
    loading,
    data: orderHistories,
    total: orderHistoriesCount,
    page
  } = useCommonGetList<SaleOrderDataType, SaleOrderDataTypeInterface>({
    url: "/sale-orders",
    additionalParams: {
      ...queryParams.value
    },
    mapData: (item) => ({
      orderDate: getFormattedDate(item.sale_order_date, "DD/MM/YYYY"),
      transactionCode: item.id,
      orderCode: item.sale_order_no,
      customerCode: item.account_name,
      customerName: item.shipping_contact_name,
      customerPhone: item.phone,
      deliveryAddress: `${item.shipping_ward} ${item.shipping_street} ${item.shipping_province} ${item.shipping_country}`,
      orderType: item.currency_type,
      orderStatus: item.delivery_status,
      paymentStatus: item.pay_status,
      totalOrderAmount: item.sale_order_amount.formatWithCommas(),
      orderDiscount: item.discount_summary.formatWithCommas() ?? "",
      amountPaid: item.total_summary.formatWithCommas() ?? "",
      totalPayment: item.total_summary.formatWithCommas() ?? "",
      orderCreator: item.sale_order_name,
      products: item.sale_order_product_mappings.map((product) => ({
        productImage: product.product_image,
        productName: product.product_name,
        quantity: product.amount.formatWithCommas() ?? "",
        unit: product.usage_unit,
        unitPrice: product.amount.formatWithCommas() ?? "",
        totalPrice: product.total.formatWithCommas() ?? "",
        subCategory: product?.sub_category?.name || "h"
      }))
    }),
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    loading,
    orderHistories,
    orderHistoriesCount,
    page,
    onPageChange,
    queryParams
  };
};
