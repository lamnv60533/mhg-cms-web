import { Box, BoxProps } from "@mui/material";
import { ReactNode } from "react";

const BadgeCustom = ({
  color,
  value,
  backgroundColor,
  ...props
}: {
  color: string;
  value?: ReactNode;
  backgroundColor?: string;
} & BoxProps) => {
  return (
    <Box
      sx={{
        whiteSpace: "nowrap",
        color: color,
        backgroundColor: backgroundColor ?? color + "30",
        padding: "3px 6px",
        borderRadius: 2,
        fontSize: 14,
        display: "inline-block",
        ...props
      }}
    >
      {value}
    </Box>
  );
};

export default BadgeCustom;
