import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import React from "react";
import { ControllerRenderProps, Path } from "react-hook-form";
import dayjs from "dayjs";

const UIDatePicker = <T, TName extends Path<T>>({
  field,
  value,
  ...rest
}: {
  field?: ControllerRenderProps<T, TName>;
  value?: string;
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        {...field}
        sx={{
          pt: "6px",
          width: "100%",
          "& div": {
            height: "40px",
            "& fieldset": {
              borderColor: "rgb(229, 231, 232)",
              borderRadius: "4px"
            }
          }
        }}
        format="DD/MM/YYYY"
        value={value ? dayjs(value) : null}
        label=""
        {...rest}
      />
    </LocalizationProvider>
  );
};

export default UIDatePicker;
