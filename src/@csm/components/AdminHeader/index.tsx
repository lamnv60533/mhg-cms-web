import React from "react";

import AppsPagination from "@crema/components/AppsPagination";
import ExportTableToExcel from "@crema/components/ExportExcel";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import ButtonRound from "@csm/components/Button/ButtonRound";
import SearchBar from "@csm/components/SearchBar";
import { ADD_USER } from "@csm/constants/AppConstant.ts";
import { Box, BoxProps, Hidden, useMediaQuery, useTheme } from "@mui/material";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

type AdminHeaderProps = {
  page: number;
  pageCount: number;
  navigateUrl?: string;
  createTitle?: string;
  isExport?: boolean;
  exportData?: {
    name: string;
    tableData: { [x: string]: string }[];
  };
  permittedRole?: string[] | string;
  isSearch?: boolean;
  handlePageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number
  ) => void;
  handleSearch?: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => void;
};

const AdminHeader: React.FC<AdminHeaderProps & BoxProps> = ({
  page,
  permittedRole,
  pageCount,
  handlePageChange,
  handleSearch,
  navigateUrl = ADD_USER,
  isExport = true,
  isSearch = true,
  exportData,
  createTitle = "superAdmin.user.create",
  ...rest
}) => {
  const { messages } = useIntl();

  const theme = useTheme();
  const navigate = useNavigate();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Box
      sx={{
        height: 60,
        display: "flex",
        alignItems: "center",
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        padding: {
          xs: "4px 10px",
          xl: "12px 10px"
        },
        ...rest
      }}
      className="apps-header"
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          width: 1,
          paddingLeft: matches ? "30px" : "0"
        }}
      >
        {isSearch && (
          <SearchBar
            overlap={false}
            onChange={handleSearch}
            placeholder={messages["common.search"] as string}
          />
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            ml: "auto"
          }}
        >
          {isExport && (
            <ExportTableToExcel
              permittedRole={permittedRole}
              name={exportData?.name}
              tableData={exportData?.tableData}
            />
          )}
          <ButtonRound
            onClick={() => navigate(navigateUrl)}
            style={{
              marginLeft: "10px"
            }}
          >
            <BsPlusLg
              style={{
                marginRight: 5,
                marginTop: 3
              }}
            />
            {matches ? <IntlMessages id="superAdmin.user.create" /> : ""}
          </ButtonRound>
          <Hidden smDown>
            <AppsPagination
              rowsPerPage={10}
              page={page}
              count={pageCount}
              onPageChange={handlePageChange}
            />
          </Hidden>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminHeader;
