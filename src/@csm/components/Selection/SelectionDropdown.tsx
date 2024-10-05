import defaultConfig from "@crema/constants/defaultConfig";
import { alpha, Box, MenuItem, Select, styled } from "@mui/material";

export interface SelectionItem {
  value: string | number;
  label: string;
}
const StyledSelect = styled(Select)(({ theme }) => ({
  maxWidth: 200,
  cursor: "pointer",
  width: "auto",
  height: 40,
  "& .MuiOutlinedInput-input": {
    paddingBottom: 10,
    paddingTop: 10,
  },

  "& .MuiSelect-select": {
    paddingLeft: 10,
    "&:focus": {
      backgroundColor: "transparent",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: defaultConfig.border,
  },
  "&:hover": {
    "& .MuiOutlinedInput-notchedOutline": {
      border: defaultConfig.border,
    },
  },
  "&.Mui-focused": {
    backgroundColor: alpha(theme.palette.common.black, 0.03),
    "& .MuiOutlinedInput-notchedOutline": {
      border: defaultConfig.border,
    },
  },
}));

export const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.up("sm")]: {
    paddingLeft: 10,
    paddingRight: 10,
  },
}));
const SelectionDropdown = ({
  selectedItem,
  onChangeSelectValue,
  options,
}: {
  selectedItem?: string | number;
  onChangeSelectValue: (value: string | number) => void;
  options: SelectionItem[];
}) => {
  return (
    <StyledSelect
      value={selectedItem}
      onChange={(e) => {
        onChangeSelectValue(e.target.value as string | number);
      }}
    >
      {options.map((option) => (
        <MenuItem
          value={option.value}
          sx={{
            padding: 2,
            cursor: "pointer",
            minHeight: "auto",
          }}
        >
          {option.label}
        </MenuItem>
      ))}
    </StyledSelect>
  );
};

export default SelectionDropdown;
