// src/modules/settingPages/components/UISelect/index.tsx
import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { Label } from "./UISelect.styles";

interface UISelectProps {
  name: string;
  label: string;
  options: { value: string | number; label: string }[];
}

const UISelect = ({ name, label, options }: UISelectProps) => {
  const { control } = useFormContext();

  return (
    <div>
      <Label id={`${name}-label`}>{label}</Label>
      <FormControl fullWidth>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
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
                "&:focus": {
                  border: "1px solid #E5E7E8",
                },
              }}
              onChange={(event: SelectChangeEvent) => {
                field.onChange(event);
              }}
            >
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </FormControl>
    </div>
  );
};

export default UISelect;