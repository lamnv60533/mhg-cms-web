import { Stack } from "@mui/material"
import { DatePicker } from "@mui/x-date-pickers"
import { Dayjs } from "dayjs"
import { Label } from "../UI.styles"

interface UIInputDateProps {
  label: string
  isAsterisk?: boolean
  format?: string
  fieldState: { error?: any }
  field: { value?: Dayjs | string }
}

const UIDatePicker = ({
  label,
  fieldState,
  field,
  isAsterisk = false,
  format = "DD/MM/YYYY",
}: UIInputDateProps) => {
  return (
    <Stack>
      <Label>
        {label}
        {isAsterisk && (
          <span style={{ color: "var(--text-color4)" }}> (*)</span>
        )}
      </Label>
      <DatePicker
        {...field}
        sx={{
          pt: "6px",
          width: "100%",
          "& div": {
            height: "40px",
            "& fieldset": {
              borderColor: "rgb(229, 231, 232) !important",
              borderRadius: "4px",
            },
          },
        }}
        format={format}
        value={field.value}
        label=""
      />
      {fieldState.error && (
        <span style={{ color: "red", fontSize: "12px" }}>
          {fieldState.error.message}
        </span>
      )}
    </Stack>
  )
}
export default UIDatePicker
