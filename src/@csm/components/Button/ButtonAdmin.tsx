import { Button, styled } from "@mui/material";
import { Fonts } from "@crema/constants/AppEnums.ts";

export const ButtonAdmin = styled(Button)(({ theme, sx }) => ({
  fontSize: "14px",
  marginRight: "50px",
  borderRadius: "30px",
  height: "40px",
  fontWeight: Fonts.SEMI_BOLD,
  color: "#FFFFFF",
  [theme.breakpoints.down("md")]: {
    fontSize: "10px",
    marginRight: "10px",
  },
  [theme.breakpoints.down("sm")]: {
    marginRight: "5px",
  },
  sx,
}));
