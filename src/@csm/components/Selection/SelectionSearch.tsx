// src/modules/settingPages/components/UISelectSearch/index.tsx
import { useAutocomplete } from "@mui/base/useAutocomplete"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import { Box } from "@mui/material"
import { FieldError } from "react-hook-form"
import { Input, Label, Listbox } from "./selection.styles"

interface SelectionSearch {
  label: string
  placeholder: string
  options: { title: string; value: string }[]
  rules?: any // Add rules prop to the interface
  field: any
  fieldState: { error?: FieldError }
  isAsterisk?: boolean
}

export default function UISelectSearch({
  label,
  placeholder,
  options,
  rules, // Destructure rules prop
  field,
  fieldState,
  isAsterisk,
}: SelectionSearch) {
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
  })

  return (
    <Box position={"relative"}>
      <Box {...getRootProps()}>
        <Label {...getInputLabelProps()}>
          {label}
          {isAsterisk && (
            <span style={{ color: "var(--text-color4)" }}> (*)</span>
          )}
        </Label>
        <Box position={"relative"}>
          <Input
            {...getInputProps()}
            placeholder={placeholder}
            value={
              options.find((option) => option.value === field.value)?.title
            }
            onChange={(event) => {
              field.onChange(event)
              getInputProps().onChange(event)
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
            const { ...optionProps } = getOptionProps({
              option,
              index,
            })
            return (
              <li
                key={"option" + option.value}
                {...optionProps}
                onClick={() => {
                  field.onChange(option.value)
                }}
              >
                {option.title}
              </li>
            )
          })}
        </Listbox>
      ) : null}
      {fieldState.error && (
        <Box component={"span"} style={{ color: "red", fontSize: "12px" }}>
          {fieldState.error.message}
        </Box>
      )}
    </Box>
  )
}
