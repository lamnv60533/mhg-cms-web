import {
  Box,
  FilledTextFieldProps,
  StandardTextFieldProps,
  OutlinedTextFieldProps
} from "@mui/material";
import { SxProps } from "@mui/system";
import { FieldError } from "react-hook-form";
import { Label } from "../UI.styles";
import TextField from "@mui/material/TextField";
import React from "react";

interface UIInputProps {
  label: string;
  placeholder: string;
  isAsterisk?: boolean;
  disabled?: boolean;
  fieldState: { error?: FieldError };
  field: Omit<
    FilledTextFieldProps | StandardTextFieldProps | OutlinedTextFieldProps,
    "variant"
  >;
  type?: string;
  isNumber?: boolean;
  isPassword?: boolean;
}

const UITextArea = ({
  label,
  placeholder,
  fieldState,
  field,
  isAsterisk,
  disabled,
  isNumber,
  isPassword = false,
  ...rest
}: UIInputProps & SxProps) => {
  return (
    <Box sx={{ ...rest }}>
      <Label>
        {label}
        {isAsterisk && (
          <span style={{ color: "var(--text-color4)" }}> (*)</span>
        )}
      </Label>
      <Box sx={{ position: "relative" }}>
        <TextField
          type="text"
          multiline
          {...field}
          inputProps={{
            "aria-label": "description",
            style: {
              minHeight: "50px",
              borderColor: fieldState.error ? "red" : "rgba(0, 0, 0, 0.12)"
            }
          }}
          placeholder={placeholder}
          sx={{
            pt: "6px",
            width: "100%",
            "& fieldset": {
              borderColor: fieldState.error ? "red" : "rgba(0, 0, 0, 0.12)"
            }
          }}
        />
      </Box>
      {fieldState.error && (
        <span style={{ color: "red", fontSize: "12px" }}>
          {fieldState.error.message}
        </span>
      )}
    </Box>
  );
};

export default UITextArea;
