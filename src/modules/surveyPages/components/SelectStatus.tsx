import { Status } from "@csm/constants/AppEnums";
import { Label } from "@csm/form-components/UI.styles";
import { Box } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectProps } from "@mui/material/Select";
import { forwardRef } from "react";
import { FieldError } from "react-hook-form";

interface SelectStatusProps {
  name: string;
  label: string;
  options: { value: string | number; label: string; status: string }[];
  fieldState?: { error?: FieldError };
}

const SelectStatus = forwardRef(
  (
    { name, label, options, fieldState, ...field }: SelectStatusProps & SelectProps,
    ref
  ) => {
    return (
      <Box maxWidth="100%" overflow="hidden" pb={2}>
        <Label id={`${name}-label`}>{label}</Label>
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
              color: "#959FA3",
            },
            ".MuiOutlinedInput-notchedOutline": {
              borderColor: fieldState?.error ? "red" : "rgba(0, 0, 0, 0.12)",
            },
            "&:hover&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgb(0, 95, 204)",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(0, 0, 0, 0.12)",
            },
          }}
          {...field}
        >
          {options.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              style={{
                width: "100%",
                display: option.status !== Status.active ? 'none' : 'block',
              }}
            >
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

export default SelectStatus;