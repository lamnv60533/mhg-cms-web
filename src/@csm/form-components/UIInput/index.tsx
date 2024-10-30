import defaultConfig from "@crema/constants/defaultConfig"
import { Box, InputProps, styled } from "@mui/material"
import { FieldError } from "react-hook-form"
import { Label } from "../UI.styles"

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  type?: string;
  fieldState: { error?: FieldError };
  field: Omit<InputProps, "ref" | "size" | "defaultValue"> & {
    value?: string | number
  }
  disabled: boolean;
}

const Input = styled("input")(() => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: defaultConfig.border,
  color: "#000",
  padding: "10px 16px",
  "::placeholder": {
    color: "#959FA3",
  },
}))

const UIInput = ({
  label,
  placeholder,
  fieldState,
  field,
  isAsterisk,
  type="text",
  disabled,
}: UIInputProps) => {
  return (
    <Box>
      <Label>
        {label}
        {isAsterisk && (
          <span style={{ color: "var(--text-color4)" }}> (*)</span>
        )}
      </Label>
      <Input
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        onChange={field.onChange}
        onBlur={field.onBlur}
        {...field}
        value={field.value || ""}
        style={{
          borderColor: fieldState.error ? "red" : "rgba(0, 0, 0, 0.12)",
        }}
      />
      {fieldState.error && (
        <span style={{ color: "red", fontSize: "12px" }}>
          {fieldState.error.message}
        </span>
      )}
    </Box>
  )
}

export default UIInput
