import { getFormattedDate } from "@crema/helpers/DateHelper";
import useCommonGetList from "../useCommonGetList";

export const useGiftHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    total: giftHistoriesCount,
    data,
    loading,
    page
  } = useCommonGetList<any>({
    url: "/gift-redemption-history",
    mapData: (item) =>
      item.products.flatMap((product) => ({
        serialNumber: "",
        documentNumber: item.sale_order?.sale_order_no,
        recognitionDate: getFormattedDate(item.modified_date, "DD/MM/YYYY"),
        customerCode: item.user[0]?.customer?.account_number,
        customerName: item.user[0]?.customer?.account_name,
        productCode: product.product_code,
        productName: product.product_name,
        convertedQuantity: 1,
        convertedUnit: product.unit,
        convertedPoints: product.point_redeem
      }))
  });

  const giftHistories = data.flatMap((giftHistoryArray, index) => {
    giftHistoryArray[0].serialNumber = (
      page.value * 10 +
      (index + 1)
    ).toString();
    return giftHistoryArray;
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    giftHistories,
    loading,
    giftHistoriesCount,
    page,
    onPageChange
  };
};
