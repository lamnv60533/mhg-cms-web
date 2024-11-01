import { useAutocomplete } from "@mui/base/useAutocomplete";
import { InputProps } from "@mui/material";
import { Box } from "@mui/system";
import { FieldError } from "react-hook-form";
import { Input, Label, Listbox } from "./selection.styles";

export default function SelectionSearch({
  label,
  placeholder,
  options,
  field,
  fieldState,
  isAsterisk,
  onClick,
}: {
  label: string;
  placeholder?: string;
  options: {
    title: string;
    value: string | number;
  }[];
  field: Omit<InputProps, "ref" | "size" | "defaultValue"> & {
    value?: string | number;
  };
  fieldState?: { error?: FieldError };
  isAsterisk?: boolean;
  onClick?: (value: { value: string | number; title: string }) => void;
}) {
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    options: { ...options },
    getOptionLabel: (option: { title: string }) => option.title,
  });

  return (
    <Box position="relative">
      <Box {...getRootProps()}>
        <Label {...getInputLabelProps()}>
          {label}
          {isAsterisk && (
            <span style={{ color: "var(--text-color4)" }}> (*)</span>
          )}
        </Label>
        <Input
          {...getInputProps()}
          placeholder={placeholder}
          value={options.find((option) => option.value === field.value)?.title}
          onChange={(event) => {
            field.onChange(event);
            getInputProps().onChange(event);
          }}
        />
      </Box>
      {fieldState?.error && (
        <Box component={"span"} style={{ color: "red", fontSize: "12px" }}>
          {fieldState?.error.message}
        </Box>
      )}
      {groupedOptions.length > 0 ? (
        <Listbox {...getListboxProps()}>
          {(groupedOptions as typeof options).map((option, index) => {
            const { ...optionProps } = getOptionProps({ option, index });
            return (
              <li
                key={option.value}
                {...optionProps}
                onClick={(e) => {
                  onClick &&
                    onClick({ value: option.value, title: option.title });
                }}
                onKeyDown={(e) => {
                  console.log(e.key);
                  if (e.key === "Enter") {
                    onClick &&
                      onClick({ value: option.value, title: option.title });
                  }
                }}
              >
                {option.title}
              </li>
            );
          })}
        </Listbox>
      ) : null}
    </Box>
  );
}
