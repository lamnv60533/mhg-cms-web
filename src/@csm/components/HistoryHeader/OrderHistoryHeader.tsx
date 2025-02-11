import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import {
  orderStatusOption,
  orderTypeData,
  paymentStatusOption
} from "@csm/types/OrderHistory";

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
        justifyContent: "space-between"
      }}
      gap={5}
    >
      <Controller
        name="dateFrom"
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
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            multiple
            fieldState={fieldState}
            options={orderTypeData}
            label={`${messages["table.orderHistoryList.orderType"] as string}`}
            {...field}
            placeholder={messages["multiselect.placeholder"] as string}
          />
        )}
      />
      <Controller
        name="orderStatus"
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            multiple
            fieldState={fieldState}
            options={orderStatusOption}
            label={`${messages["table.orderHistoryList.orderStatus"] as string}`}
            {...field}
            placeholder={messages["multiselect.placeholder"] as string}
          />
        )}
      />
      <Controller
        name="paymentStatus"
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            multiple
            fieldState={fieldState}
            options={paymentStatusOption}
            label={`${messages["table.orderHistoryList.paymentsStatus"] as string}`}
            {...field}
            placeholder={messages["multiselect.placeholder"] as string}
          />
        )}
      />
    </Box>
  );
};

export default OrderHistoryHeader;
