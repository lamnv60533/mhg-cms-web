import * as React from "react";
import { useAutocomplete } from "@mui/base/useAutocomplete";
import { styled, Box } from "@mui/system";
import { Input, Label, Listbox } from "./selection.styles";

export default function SelectionSearch({
  label,
  placeholder,
  options,
  field,
  fieldState,
  isAsterisk,
  onClick,
  value,
}) {
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    options: options,
    getOptionLabel: (option) => option.title,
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
          value={
            options.find((option) => option.value === field.value)?.title
          }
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
            const { key, ...optionProps } = getOptionProps({ option, index });
            return (
              <li
                key={key}
                {...optionProps}
                onClick={(e) => {
                  onClick && onClick({value: option.value, title: option.title});
                }}
                onKeyDown={(e) => {
                  console.log(e.key);
                  if (e.key === "Enter") {
                    onClick && onClick({value: option.value, title: option.title});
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
