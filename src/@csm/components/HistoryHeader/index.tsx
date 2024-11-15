import React, { ReactNode } from "react";
import { Box, BoxProps, Hidden, useMediaQuery, useTheme } from "@mui/material";
import AppsPagination from "@crema/components/AppsPagination";
import { useIntl } from "react-intl";
import ButtonRound from "@csm/components/Button/ButtonRound";
import ExportTableToExcel from "@crema/components/ExportExcel";
import { Controller, FormProvider, useForm } from "react-hook-form";
import CardHeaderWithSearch from "../CardHeaderWithSearch";
import CardTableHeader from "../CardHeaderWithSearch";

type HistoryHeaderProps = {
  children: ReactNode;
  page: number;
  pageCount: number;
  isExport?: boolean;
  createTitle?: string;
  exportData?: {
    name: string;
    tableData: { [x: string]: string }[];
  };
  permittedRole?: string[] | string;

  handlePageChange?: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void
};

const HistoryHeader: React.FC<HistoryHeaderProps & BoxProps> = ({
  children,
  page,
  pageCount,
  handlePageChange,
  isExport = true,
  exportData,
  ...rest
}) => {

  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));

  const handleFilter = () => {
  };

  return (
    <Box
      sx={{
        height: 200,
        display: "flex",
        alignItems: "center",
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        padding: {
          xs: "4px 10px",
          xl: "12px 10px",
        },
        ...rest
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "left",
          width: "100%",
          paddingLeft: matches ? "30px" : "0",
          paddingRight: matches ? "30px" : "0",
          rowGap: 5
        }}
      >
        {children}
        <CardTableHeader onSearch={null} onPageChange={handlePageChange} listLength={10} totalProducts={pageCount} page={page} isDisplaySearch={false}
          trailingButton={
            <>
              {isExport && (
                <ExportTableToExcel
                  name={exportData?.name}
                  tableData={exportData?.tableData}
                />
              )}
              <ButtonRound
                variant="contained"
                onClick={handleFilter}
                sx={{
                  backgroundColor: "var(--bg-color4)",
                  ".MuiButton-icon": {
                    marginRight: matches ? "8px" : "0",
                    marginLeft: matches ? "-4px" : "0",
                  },
                  padding: "10px 30px",
                  borderRadius: "30px",
                  ml: "10px",
                }}
              >
                {matches ? "Lọc dữ liệu" : ""}
              </ButtonRound>
            </>
          } />
      </Box>
    </Box >
  );
};

export default HistoryHeader;
