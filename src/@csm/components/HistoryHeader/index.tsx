import React from "react";

import { Box, BoxProps, Hidden, Typography, useMediaQuery, useTheme } from "@mui/material";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { ADD_USER } from "@csm/constants/AppConstant.ts";
import AppsPagination from "@crema/components/AppsPagination";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import plusIcon from "/assets/images/Plus.svg";
import SearchBar from "@csm/components/SearchBar";
import ButtonRound from "@csm/components/Button/ButtonRound";
import ExportTableToExcel from "@crema/components/ExportExcel";
import UIInput from "@csm/form-components/UIInput";
import { Controller, FormProvider, useForm } from "react-hook-form";

type HistoryHeaderProps = {
  page: number;
  pageCount: number;
  navigateUrl?: string;
  createTitle?: string;
  isExport?: boolean;
  exportData?: {
    name: string;
    tableData: { [x: string]: string }[];
  };
  isSearch?: boolean;
  handlePageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void;
  handleSearch?: (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => void;
};

const HistoryHeader: React.FC<HistoryHeaderProps & BoxProps> = ({
  page,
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

  const onSubmit = (data: any) => {

  };
  const methods = useForm({

  });

  return (
    <Box
      sx={{
        height: 164,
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
          flexDirection: "column",
          alignItems: "center",
          width: 1,
          paddingLeft: matches ? "30px" : "0",
          paddingRight: matches ? "30px" : "0",
        }}
      >
        <FormProvider {...methods}>
          <Box
            component="form"
            onSubmit={methods.handleSubmit(onSubmit)}
            bgcolor={"#fff"}
            sx={{ display: "flex" , width: "100%", justifyContent: "space-between"}}
          >
            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box >
                  <UIInput
                    label="Từ ngày"
                    placeholder={`${messages["login.username.placeholder"]}`}
                    fieldState={fieldState}
                    field={field} disabled={false} />
                </Box>
              )}
            />
            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box >
                  <UIInput
                    label="Đến ngày"
                    placeholder={`${messages["login.username.placeholder"]}`}
                    fieldState={fieldState}
                    field={field} disabled={false} />
                </Box>
              )}
            />
            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box >
                  <UIInput
                    label="Loại đơn hàng"
                    placeholder={`${messages["login.username.placeholder"]}`}
                    fieldState={fieldState}
                    field={field} disabled={false} />
                </Box>
              )}
            />
            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box >
                  <UIInput
                    label="Trạng thái đơn hàng"
                    placeholder={`${messages["login.username.placeholder"]}`}
                    fieldState={fieldState}
                    field={field} disabled={false} />
                </Box>
              )}
            />
            <Controller
              name="email"
              control={methods.control}
              render={({ field, fieldState }) => (
                <Box >
                  <UIInput
                    label="Trạng thái thanh toán"
                    placeholder={`${messages["login.username.placeholder"]}`}
                    fieldState={fieldState}
                    field={field} disabled={false} />
                </Box>
              )}
            />
          </Box>
        </FormProvider>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            ml: "auto",
            mt: "15px"
          }}
        >
          {isExport && (
            <ExportTableToExcel
              name={exportData?.name}
              tableData={exportData?.tableData}
            />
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
            {/* {matches ? <IntlMessages id="superAdmin.user.create" /> : ""} */}
            Lọc dữ liệu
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

export default HistoryHeader;
