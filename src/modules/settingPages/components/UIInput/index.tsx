import { Box, styled } from "@mui/material";
import { ControllerRenderProps, FieldError } from "react-hook-form";

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  field: ControllerRenderProps;
  fieldState: { error?: FieldError };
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

const Label = styled("label")({
  display: "block",
  marginBottom: "8px",
  fontWeight: 400,
  fontSize: "14px",
});

const UIInput = ({
  label,
  placeholder,
  field,
  fieldState,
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
        value={field.value ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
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
