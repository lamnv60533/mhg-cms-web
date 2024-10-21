// src/modules/settingPages/components/UISelectSearch/index.tsx
import { useAutocomplete } from "@mui/base/useAutocomplete";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Box } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { Label, Input, Listbox } from "./selection.styles";

interface SelectionSearch {
  name: string;
  label: string;
  placeholder: string;
  options: { title: string; value: string }[];
  rules?: any; // Add rules prop to the interface
}

export default function UISelectSearch({
  name,
  label,
  placeholder,
  options,
  rules, // Destructure rules prop
}: SelectionSearch) {
  const { control } = useFormContext();
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    id: "use-autocomplete-demo",
    options: options,
    getOptionLabel: (option) => option.title,
  });

  return (
    <Controller
      name={name}
      control={control}
      rules={rules} // Pass rules to the Controller
      render={({ field, fieldState }) => (
        <Box position={"relative"}>
          <Box {...getRootProps()}>
            <Label {...getInputLabelProps()}>{label}</Label>
            <Box position={"relative"}>
              <Input
                {...getInputProps()}
                placeholder={placeholder}
                value={
                  options.find((option) => option.value === field.value)?.title || ""
                }
                onChange={(event) => {
                  field.onChange(event);
                  getInputProps().onChange(event);
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  right: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}
              >
                <KeyboardArrowDownIcon sx={{ color: "#959FA3" }} />
              </Box>
            </Box>
          </Box>
          {groupedOptions.length > 0 ? (
            <Listbox {...getListboxProps()}>
              {(groupedOptions as typeof options).map((option, index) => {
                const { key, ...optionProps } = getOptionProps({
                  option,
                  index,
                });
                return (
                  <li
                    key={key}
                    {...optionProps}
                    onClick={() => {
                      field.onChange(option.value);
                    }}
                  >
                    {option.title}
                  </li>
                );
              })}
            </Listbox>
          ) : null}
          {fieldState.error && (
            <Box component={"span"} style={{ color: "red", fontSize: "12px" }}>
              {fieldState.error.message}
            </Box>
          )}
        </Box>
      )}
    />
  );
}