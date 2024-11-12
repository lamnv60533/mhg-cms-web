import React from "react";
import { Box, BoxProps, Hidden, Typography, useMediaQuery, useTheme } from "@mui/material";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { ADD_USER } from "@csm/constants/AppConstant.ts";
import AppsPagination from "@crema/components/AppsPagination";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import plusIcon from "/assets/images/Plus.svg";
import ButtonRound from "@csm/components/Button/ButtonRound";
import ExportTableToExcel from "@crema/components/ExportExcel";
import { Controller, FormProvider, useForm } from "react-hook-form";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import UISelect from "@csm/form-components/UISelect";
import ButtonAdd from "../Button/ButtonAdd";

type HistoryHeaderProps = {
  page: number;
  pageCount: number;
  // navigateUrl?: string;vn
  createTitle?: string;
  isExport?: boolean;
  exportData?: {
    name: string;
    tableData: { [x: string]: string }[];
  };
  isSearch?: boolean;
  handlePageChange?: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => void
};

const orderTypeData = [
  {
    label: "Loại đơn hàng 1",
    value: "type1",
  },
  {
    label: "Loại đơn hàng 2",
    value: "type2",
  },
];

const orderStatusOption = [
  {
    label: "Đã hoàn thành",
    value: "done",
  },
  {
    label: "Chưa hoàn thành",
    value: "undone",
  },
];

const paymentStatusOption = [
  {
    label: "Đã thanh toán",
    value: "paid",
  },
  {
    label: "Chưa thanh toán",
    value: "unpaid",
  },
];



const HistoryHeader: React.FC<HistoryHeaderProps & BoxProps> = ({
  page,
  pageCount,
  handlePageChange,
  isExport = true,
  exportData,
}) => {
  const { messages } = useIntl();

  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));

  const handleFilter = () => {
  };

  const onSubmit = (data: any) => {

  };

  const methods = useForm({
    defaultValues: {
      dateFrom: null,
      dateTo: null,
      orderType: orderTypeData[0].value,
      orderStatus: orderStatusOption[0].value,
      paymentStatus: paymentStatusOption[0].value,
    },
  });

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
        }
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
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 5,
              width: "100%",
              justifyContent: "space-between",
            }}
            gap={5}
          >
            <Controller
              name="dateFrom"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIDatePicker
                  label={`${messages["notify.from"] as string}`}
                  fieldState={fieldState}
                  field={field}
                  format="DD/MM/YYYY"
                />
              )}
            />
            <Controller
              name="dateTo"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIDatePicker
                  label={`${messages["notify.to"] as string}`}
                  fieldState={fieldState}
                  field={field}
                  format="DD/MM/YYYY"
                />
              )}
            />
            <Controller
              name="orderType"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={orderTypeData}
                  label={`${messages["table.orderHistoryList.orderType"] as string}`}
                  {...field}
                />
              )}
            />
            <Controller
              name="orderStatus"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={orderStatusOption}
                  label={`${messages["table.orderHistoryList.orderStatus"] as string}`}
                  {...field}
                />
              )}
            />
            <Controller
              name="paymentStatus"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={paymentStatusOption}
                  label={`${messages["table.orderHistoryList.paymentsStatus"] as string}`}
                  {...field}
                />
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
            onClick = {handleFilter}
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
