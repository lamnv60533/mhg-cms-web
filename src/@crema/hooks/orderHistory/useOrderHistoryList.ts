import {
    SaleOrderDataType,
    SaleOrderDataTypeInterface
  } from "@csm/types/OrderHistory";
  import useCommonGetList from "../useCommonGetList";
  import { getFormattedDate } from "@crema/helpers/DateHelper";
  
  export const useOrderHistoryList = ({
    permittedRole
  }: {
    permittedRole?: string[] | string;
  } = {}) => {
    const index = 0;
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
        customerCode: item.account_name,
        customerName: item.shipping_contact_name,
        customerPhone: item.phone,
        deliveryAddress: `${item.shipping_ward} ${item.shipping_street} ${item.shipping_province} ${item.shipping_country}`,
        orderType: item.currency_type,
        orderStatus: item.delivery_status,
        paymentStatus: item.pay_status,
        totalOrderAmount: item.sale_order_amount,
        orderDiscount: item.sale_order_product_mappings.reduce(
          (total, product) => total + (product.discount || 0),
          0
        ),
        amountPaid: item.total_receipted_amount,
        totalPayment: item.total_summary,
        orderCreator: item.sale_order_name,
        products: item.sale_order_product_mappings.map((product) => ({
          productImage: product.product_image,
          productName: product.product_name,
          quantity: product.amount,
          unit: product.usage_unit,
          unitPrice: product.usage_unit_price,
          totalPrice: product.total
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
      onPageChange
    };
  };