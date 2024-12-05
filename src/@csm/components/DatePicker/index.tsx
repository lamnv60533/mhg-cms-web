import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, DatePickerProps } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import { ControllerRenderProps, Path } from "react-hook-form";

const UIDatePicker = <T, TName extends Path<T>>({
  field,
  value,
  isDisabled,
  ...rest
}: {
  field?: ControllerRenderProps<T, TName>;
  value?: string;
  isDisabled?: boolean;
} & DatePickerProps<string>) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        {...field}
        sx={{
          pt: "6px",
          minWidth: "145px",
          width: "100%",
          "& div": {
            height: "40px",
            "& fieldset": {
              borderColor: "rgb(229, 231, 232)",
              borderRadius: "4px"
            }
          }
        }}
        disabled={isDisabled}
        format="DD/MM/YYYY"
        value={value ? dayjs(value) : null}
        label=""
        {...rest}
      />
    </LocalizationProvider>
  );
};

export default UIDatePicker;
