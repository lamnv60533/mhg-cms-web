// src/modules/settingPages/components/UISelectSearch/UISelectSearch.styles.ts
import defaultConfig from "@crema/constants/defaultConfig";
import { styled } from "@mui/system";

export const Label = styled("label")({
  display: "block",
  marginBottom: "8px",
  fontWeight: 400,
  fontSize: "14px",
});

export const Input = styled("input")(({ theme }) => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: defaultConfig.border,
  color: "#000",
  padding: "10px 32px 10px 16px",
  "::placeholder": {
    color: "#959FA3",
  },
}));

export const Listbox = styled("ul")(({ theme }) => ({
  right: 0,
  left: 0,
  top: "106%",
  padding: "4px 0",
  borderRadius: "4px",
  border: defaultConfig.border,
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
}));
