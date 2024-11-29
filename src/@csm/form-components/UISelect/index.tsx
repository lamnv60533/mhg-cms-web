// src/modules/settingPages/components/UISelect/index.tsx
import { textLight } from "@crema/constants/defaultConfig";
import { Box, BoxProps } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectProps } from "@mui/material/Select";
import { forwardRef } from "react";
import { FieldError } from "react-hook-form";
import { Label } from "../UI.styles";

interface UISelectProps {
  name: string;
  label: string;
  options: { value: string | number; label: string }[];
  fieldState?: { error?: FieldError };
  defaultValueName?: string;
  isAsterisk?: boolean;
  boxProps?: BoxProps;
}

const UISelect = forwardRef(
  (
    {
      name,
      label,
      options,
      defaultValueName,
      fieldState,
      isAsterisk = false,
      boxProps,
      ...field
    }: UISelectProps & SelectProps,
    ref
  ) => {
    return (
      <Box maxWidth="100%" overflow="hidden" pb={2} {...boxProps}>
        <Label id={`${name}-label`}>
          {label}
          {isAsterisk && (
            <span style={{ color: "var(--text-color4)" }}> (*)</span>
          )}
        </Label>
        <Select
          ref={ref}
          labelId={`${name}-label`}
          sx={{
            width: "100%",
            height: "40px",
            borderRadius: "4px",
            color: "#000",
            boxShadow: "none",

            "::placeholder": {
              color: "#959FA3"
            },
            ".MuiOutlinedInput-notchedOutline": {
              borderColor: fieldState?.error ? "red" : "rgba(0, 0, 0, 0.12)"
            },
            "&:hover&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgb(0, 95, 204)"
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: fieldState?.error ? "red" : "rgba(0, 0, 0, 0.12)"
            }
          }}
          SelectDisplayProps={{
            style: {
              color: !field.value ? textLight.secondary : undefined,
              maxWidth: "100%",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          }}
          renderValue={
            !field.value
              ? (value) => {
                  return !value ? field.placeholder : value.toString();
                }
              : defaultValueName &&
                  !options.some((option) => option.value === field.value)
                ? () => {
                    return defaultValueName;
                  }
                : undefined
          }
          {...field}
        >
          {options.map((option, index) => (
            <MenuItem key={`${option.value}${index}`} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
        {fieldState?.error && (
          <Box component={"span"} style={{ color: "red", fontSize: "12px" }}>
            {fieldState?.error.message}
          </Box>
        )}
      </Box>
    );
  }
);

export default UISelect;
