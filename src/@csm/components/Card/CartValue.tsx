import { Box, BoxProps, Typography } from "@mui/material";
import { ReactNode } from "react";
import Card from "./Card";
const palette = {
  red: {
    icon: "#FA5A7D",
    bg: "#FFE2E5",
  },
  yellow: {
    icon: "#FF947A",
    bg: "#FFF4DE",
  },
  green: {
    icon: "#4CD964",
    bg: "#E7F9EF",
  },
  purple: {
    icon: "#5E84E2",
    bg: "#EAEFFF",
  },
};

const CartValue = ({
  colorScheme,
  icon,
  value,
  name,
  ...props
}: BoxProps & {
  name: string;
  value: number | string;
  icon: ReactNode;
  colorScheme: "red" | "yellow" | "green" | "purple";
}) => {
  return (
    <Card
      textAlign="left"
      p="20px"
      width="180px"
      height="180px"
      bgcolor={palette[colorScheme].bg}
      {...props}
    >
      <Box
        display="flex"
        alignContent={"center"}
        justifyContent={"center"}
        width="40px"
        height="40px"
        borderRadius="50%"
        color={palette[colorScheme].icon}
        bgcolor={palette[colorScheme].icon}
      >
        {icon}
      </Box>
      <Typography fontSize="24px" sx={{ mt: 2, fontWeight: 700 }}>
        {value}
      </Typography>
      <Box flexGrow={1}></Box>
      <Typography>{name}</Typography>
    </Card>
  );
};

export default CartValue;
