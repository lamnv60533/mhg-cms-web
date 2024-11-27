import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";

const orderTypeData = [
  {
    label: "Loại đơn hàng 1",
    value: "type1",
  },
  {
    label: "Loại đơn hàng 2",
    value: "type2",
  },
];

const orderStatusOption = [
  {
    label: "Đã hoàn thành",
    value: "done",
  },
  {
    label: "Chưa hoàn thành",
    value: "undone",
  },
];

const paymentStatusOption = [
  {
    label: "Đã thanh toán",
    value: "paid",
  },
  {
    label: "Chưa thanh toán",
    value: "unpaid",
  },
];

const OrderHistoryHeader = ({ control }) => {
  const { messages } = useIntl();

  return (
    <Box
      component="form"
      bgcolor={"#fff"}
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: 5,
        width: "100%",
        justifyContent: "space-between",
      }}
      gap={5}
    >
      <Controller
        name="dateFrom"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UIDatePicker
            label={`${messages["notify.from"] as string}`}
            fieldState={fieldState}
            field={field}
            format="DD/MM/YYYY"
          />
        )}
      />
      <Controller
        name="dateTo"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UIDatePicker
            label={`${messages["notify.to"] as string}`}
            fieldState={fieldState}
            field={field}
            format="DD/MM/YYYY"
          />
        )}
      />
      <Controller
        name="orderType"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            fieldState={fieldState}
            options={orderTypeData}
            label={`${messages["table.orderHistoryList.orderType"] as string}`}
            {...field}
          />
        )}
      />
      <Controller
        name="orderStatus"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            fieldState={fieldState}
            options={orderStatusOption}
            label={`${messages["table.orderHistoryList.orderStatus"] as string}`}
            {...field}
          />
        )}
      />
      <Controller
        name="paymentStatus"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            fieldState={fieldState}
            options={paymentStatusOption}
            label={`${messages["table.orderHistoryList.paymentsStatus"] as string}`}
            {...field}
          />
        )}
      />
    </Box>
  );
}

export default OrderHistoryHeader