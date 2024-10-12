import React, { ReactNode } from "react";

import { Box, BoxProps } from "@mui/material";

type AppsHeaderProps = {
  children: ReactNode;
  boxProps?: BoxProps;
};

const AppsHeader: React.FC<AppsHeaderProps> = ({ children, boxProps }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        height: 60,
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        padding: {
          xs: "4px 10px",
          xl: "12px 10px",
        },
        ...boxProps,
      }}
      className="apps-header"
    >
      {children}
    </Box>
  );
};

export default AppsHeader;
