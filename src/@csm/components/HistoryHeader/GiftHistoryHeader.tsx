import UIDatePicker from "@csm/form-components/UIDatePicker";
import { Box } from "@mui/material";
import { Controller } from "react-hook-form";
import { useIntl } from "react-intl";

const GiftHistoryHeader = ({ control }) => {
  const { messages } = useIntl();

  return (
    <Box
      component="form"
      bgcolor={"#fff"}
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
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
    </Box>
  );
};

export default GiftHistoryHeader;
