import defaultConfig from "@crema/constants/defaultConfig";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Box, InputProps, styled } from "@mui/material";
import { SxProps } from "@mui/system";
import { useState } from "react";
import { FieldError } from "react-hook-form";
import { formatNumberWithCommas } from "../../../extention";
import { Label } from "../UI.styles";

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  disabled?: boolean;
  fieldState: { error?: FieldError };
  field: Omit<InputProps, "ref" | "size" | "defaultValue"> & {
    value?: string | number;
    max?: string;
  };
  type?: string;
  isNumber?: boolean;
  isDouble?: boolean;
  isPassword?: boolean;
}

const Input = styled("input")(() => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: defaultConfig.border,
  color: "#000",
  padding: "10px 16px",
  "::placeholder": {
    color: "#959FA3"
  },
  MozAppearance: "textfield",
  "&:hover": {
    MozAppearance: "textfield"
  },
  "&:focus": {
    MozAppearance: "textfield"
  },
  "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
    WebkitAppearance: "none"
  }
}));

const UIInput = ({
  label,
  placeholder,
  fieldState,
  field,
  isAsterisk,
  disabled,
  isNumber,
  isDouble,
  isPassword = false,
  ...rest
}: UIInputProps & SxProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  return (
    <Box sx={{ ...rest }}>
      <Label>
        {label}
        {isAsterisk && (
          <span style={{ color: "var(--text-color4)" }}> (*)</span>
        )}
      </Label>
      <Box sx={{ position: "relative" }}>
        <Input
          type={isPassword && !showPassword ? "password" : "text"}
          disabled={disabled}
          placeholder={placeholder}
          onBlur={field.onBlur}
          pattern={isNumber ? "[0-9]*" : undefined}
          {...field}
          onChange={(e) => {
            if (isNumber) {
              e.target.value = Number(
                e.target.value.replace(/\D/g, "")
              )?.formatWithCommas();
            }
            if (isDouble) {
              if (e.target.value.endsWith(".")) {
                e.target.value = formatNumberWithCommas(
                  e.target.value.replace(/[^0-9.]/g, "")
                );
                if (!e.target.value.includes(".")) e.target.value += ".";
              } else {
                e.target.value = formatNumberWithCommas(
                  e.target.value.replace(/[^0-9.]/g, "")
                );
              }
            }
            field.onChange(e);
          }}
          value={field.value ?? ""}
          style={{
            borderColor: fieldState.error ? "red" : "rgba(0, 0, 0, 0.12)"
          }}
        />
        {isPassword && (
          <Box
            position="absolute"
            right="10px"
            top="50%"
            sx={{
              transform: "translateY(-44%)",
              cursor: "pointer",
              color: "#959FA3"
            }}
            onClick={togglePasswordVisibility}
          >
            {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
          </Box>
        )}
      </Box>
      {fieldState.error && (
        <span style={{ color: "red", fontSize: "12px" }}>
          {fieldState.error.message}
        </span>
      )}
    </Box>
  );
};

export default UIInput;
