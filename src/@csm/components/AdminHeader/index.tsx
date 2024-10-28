import React from "react";

import { Box, BoxProps, Hidden, useMediaQuery, useTheme } from "@mui/material";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { ADD_USER } from "@csm/constants/AppConstant.ts";
import AppsPagination from "@crema/components/AppsPagination";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import ExcelFileIcon from "/assets/images/ExcelFile_Icon.svg";
import plusIcon from "/assets/images/Plus.svg";
import SearchBar from "@csm/components/SearchBar";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";

type AdminHeaderProps = {
  page: number;
  pageCount: number;
  navigateUrl?: string;
  createTitle?: string;
  isExport?: boolean;
  isSearch?: boolean;
  handlePageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void;
  handleSearch?: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => void;
};

const AdminHeader: React.FC<AdminHeaderProps & BoxProps> = ({
  page,
  pageCount,
  handlePageChange,
  handleSearch,
  navigateUrl = ADD_USER,
  isExport = true,
  isSearch = true,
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
          xl: "12px 10px",
        },
        ...rest,
      }}
      className="apps-header"
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          width: 1,
          paddingLeft: matches ? "30px" : "0",
        }}
      >
        {isSearch && (
          <SearchBar
            overlap={false}
            onChange={handleSearch}
            placeholder={messages["common.searchHere"] as string}
          />
        )}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            ml: "auto",
          }}
        >
            {isExport && (
          <ButtonRound
            variant="contained"
            sx={{
              backgroundColor: "var(--text-color)",
              "&:hover": {
                backgroundColor: "var(--bg-color3)",
                borderColor: "var(--bg-color3)",
              },
              ".MuiButton-icon": {
                marginRight: matches ? "8px" : "0",
                marginLeft: matches ? "-4px" : "0",
              },
              borderRadius: "30px",
            }}
            startIcon={<img src={ExcelFileIcon} alt={"ExcelFile icon"} />}
          >
            {matches ? <IntlMessages id="superAdmin.user.exportExcel" /> : ""}
          </ButtonRound>
                )}
          <ButtonRound
            variant="contained"
            onClick={() => navigate(navigateUrl)}
            sx={{
              backgroundColor: "var(--bg-color4)",
              ".MuiButton-icon": {
                marginRight: matches ? "8px" : "0",
                marginLeft: matches ? "-4px" : "0",
              },
              borderRadius: "30px",
              ml: "10px",
            }}
            startIcon={
              createTitle ? null : <img src={plusIcon} alt={"plus icon"} />
            }
          >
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
