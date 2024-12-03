import useCommonGetList from "../useCommonGetList";

export const useGiftHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const {
    data,
    loading,
    page,
  } = useCommonGetList<any>({
    url: "/gift-redemption-history",
    mapData: (item) =>
      //chia mỗi item theo từng product
      item.products.flatMap((product) => ({
        documentNumber: item.sale_order?.sale_order_no,
        recognitionDate: item.modified_date,
        customerCode: item.user[0]?.customer?.account_number,
        customerName: item.user[0]?.name,
        productCode: product.product_code,
        productName: product.product_name,
        convertedQuantity: 1,
        convertedUnit: product.unit,
        convertedPoints: product.point_redeem
      })),
  });

  //flat lại thành 1 array
  const giftHistories = data.flat(1);
  const giftHistoriesCount = giftHistories.length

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
