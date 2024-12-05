import { forwardRef } from "react";
import OutlinedInput from '@mui/material/OutlinedInput';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectProps } from '@mui/material/Select';
import { Box, BoxProps } from '@mui/material';
import { FieldError } from 'react-hook-form';
import { Label } from "../UI.styles";

interface MuitiUISelectProps {
    name: string;
    label: string;
    options: { value: string | number; label: string }[];
    fieldState?: { error?: FieldError };
    defaultValueName?: string;
    isAsterisk?: boolean;
    boxProps?: BoxProps;
}

const UIMuitiSelect = forwardRef(
    (
        {
            name,
            label,
            options,
            defaultValueName,
            fieldState,
            isAsterisk = false,
            boxProps,
            value = [],
            onChange,
            ...field
        }: MuitiUISelectProps & SelectProps,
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
                    multiple
                    displayEmpty
                    ref={ref}
                    labelId={`${name}-label`}
                    value={Array.isArray(value) ? value : []}
                    onChange={onChange}
                    input={<OutlinedInput />}
                    renderValue={(selected) => {
                        if (Array.isArray(selected) && selected.length > 0) {
                            return selected
                                .map((val) => options.find((option) => option.value === val)?.label)
                                .join(", ");
                        }
                        return defaultValueName || "Chọn nhiều giá trị";
                    }}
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
                    }}
                    {...field}
                >
                    {options.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
                {fieldState?.error && (
                    <Box component="span" style={{ color: "red", fontSize: "12px" }}>
                        {fieldState?.error.message}
                    </Box>
                )}
            </Box>
        );
    }
);


export default UIMuitiSelect;