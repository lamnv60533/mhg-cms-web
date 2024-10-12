import { Box, InputProps, styled } from "@mui/material";
import { FieldError } from "react-hook-form";
import { Label } from "../UISelect/UISelect.styles";

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  field: ControllerRenderProps;
  fieldState: { error?: FieldError };
  field: Omit<InputProps, "ref" | "size" | "defaultValue" | "value">;
}

const Input = styled("input")(() => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: "1px solid #E5E7E8",
  color: "#000",
  padding: "10px 16px",
  "::placeholder": {
    color: "#959FA3",
  },
}));

const UIInput = ({ label, placeholder, fieldState, field,
                     isAsterisk,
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
        placeholder={placeholder}
        onChange={field.onChange}
        onBlur={field.onBlur}
        {...field}
        style={{ borderColor: fieldState.error ? "red" : "#E5E7E8" }}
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
