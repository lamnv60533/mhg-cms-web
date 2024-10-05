import { useAutocomplete } from "@mui/base/useAutocomplete"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import { Box } from "@mui/material"
import { styled } from "@mui/system"
interface UISelectSearchProps {
  label: string
  placeholder: string
  options: { title: string }[]
}

const Label = styled("label")({
  display: "block",
  marginBottom: "8px",
  fontWeight: 400,
  fontSize: "14px",
})

const Input = styled("input")(({ theme }) => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: "1px solid #E5E7E8",
  color: "#000",
  padding: "10px 32px 10px 16px",
  "::placeholder": {
    color: "#959FA3",
  },
}))

const Listbox = styled("ul")(({ theme }) => ({
  right: 0,
  left: 0,
  top: "106%",
  padding: "4px 0",
  borderRadius: "4px",
  border: "1px solid #E5E7E8",
  zIndex: 1,
  position: "absolute",
  listStyle: "none",
  backgroundColor: "#fff",
  overflow: "auto",
  maxHeight: 200,
  "& li": {
    padding: "0 16px 5px",
  },
  "& li.Mui-focused": {
    backgroundColor: "#4a8df6",
    color: "white",
    cursor: "pointer",
  },
  "& li:active": {
    backgroundColor: "#2977f5",
    color: "white",
  },
  ...theme.applyStyles("dark", {
    backgroundColor: "#000",
  }),
}))

export default function UISelectSearch({
  label,
  placeholder,
  options,
}: UISelectSearchProps) {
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
        <Label {...getInputLabelProps()}>{label}</Label>
        <Box position={"relative"}>
          <Input {...getInputProps()} placeholder={placeholder} />
          <Box
            sx={{
              position: "absolute",
              right: "8px",
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
          >
            <KeyboardArrowDownIcon  sx={{ color: "#959FA3" }} />
          </Box>
        </Box>
      </Box>
      {groupedOptions.length > 0 ? (
        <Listbox {...getListboxProps()}>
          {(groupedOptions as typeof options).map((option, index) => {
            const { key, ...optionProps } = getOptionProps({ option, index })
            return (
              <li key={key} {...optionProps}>
                {option.title}
              </li>
            )
          })}
        </Listbox>
      ) : null}
    </Box>
  )
}
