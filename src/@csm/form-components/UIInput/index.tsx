import defaultConfig from "@crema/constants/defaultConfig";
import { Box, InputProps, styled } from "@mui/material";
import { FieldError } from "react-hook-form";
import { Label } from "../UI.styles";

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  disabled?: boolean;
  fieldState: { error?: FieldError };
  field: Omit<InputProps, "ref" | "size" | "defaultValue"> & {
    value?: string | number;
  };
  type?: string;
  isNumber?: boolean;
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
  "-moz-appearance": "textfield",
  "&:hover": {
    "-moz-appearance": "textfield",
  },
  "&:focus": {
    "-moz-appearance": "textfield",
  },
  "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
    "-webkit-appearance": "none",
  },
}));

const UIInput = ({
  label,
  placeholder,
  fieldState,
  field,
  isAsterisk,
  disabled,
  isNumber,
  type = "text",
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
        onBlur={field.onBlur}
        pattern={isNumber ? "[0-9]*" : undefined}
        {...field}
        onChange={(e) => {
          if (isNumber) {
            e.target.value = Number(
              e.target.value.replace(/\D/g, "")
            ).toLocaleString();
          }
          field.onChange(e);
        }}
        value={field.value ?? ""}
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
  );
};

export default UIInput;
