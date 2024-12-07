import { getFormattedDate } from "@crema/helpers/DateHelper";
import {
  AccumulationMethod,
  PointHistoryDataType
} from "@csm/types/PointHistory";
import { useSignal } from "@preact/signals-react";
import { useIntl } from "react-intl";
import useCommonGetList from "../useCommonGetList";

export const usePointHistoryList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { messages } = useIntl();
  const queryParams = useSignal<{
    from_date: string | null;
    to_date: string | null;
    order_type: string;
    pay_status: string;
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
    data: pointHistories,
    total: pointHistoriesCount,
    page
  } = useCommonGetList<any, PointHistoryDataType>({
    url: "/points-histories",
    additionalParams: {
      ...queryParams.value
    },
    mapData: (item) => {
      const customer = item?.user?.[0]?.customer;
      const subCategory = item?.sub_category?.[0];
      const data: PointHistoryDataType = {
        recognitionDate: getFormattedDate(item.created_at, "DD/MM/YYYY"),
        subIndustry: subCategory?.name || "",
        customerCode: customer?.account_number || "",
        customerName: customer.account_name || "",
        convertedValue: Number(item.amount_converted).formatWithCommas(),
        convertedPoints: Number(item.point).formatWithCommas(),
        recognizedValue: Number(item.amount_credit).formatWithCommas(),
        recognizedPoints: Number(item.point).formatWithCommas()
      };
      const isTraining = item?.campains?.[0]?.trainingId;
      switch (item.accumulation_method) {
        case AccumulationMethod.DISCOUNT_ON_TOTAL_ORDER: {
          data.accumulationType = messages["common.orders"] as string;
          data.documentNumber = item.sale_order_id;
          break;
        }
        case AccumulationMethod.BY_CAMPAIGN:
          data.documentNumber = item.campains[0].id;
          if (isTraining) {
            data.accumulationType = messages[
              "point.history.training"
            ] as string;
            break;
          }
          data.accumulationType = messages["point.history.survey"] as string;
          break;
        case AccumulationMethod.REDEEM:
          data.accumulationType = messages["point.history.redeem"] as string;
          data.documentNumber = item.sale_order_id;
          break;
      }

      return data;
    },
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  return {
    queryParams,
    loading,
    pointHistories,
    pointHistoriesCount,
    page,
    onPageChange
  };
};
