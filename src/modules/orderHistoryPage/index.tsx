import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { useOrderHistoryList } from "@crema/hooks/orderHistory/useOrderHistoryList";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import OrderHistoryHeader from "@csm/components/HistoryHeader/OrderHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { SaleOrderDataTypeInterface } from "@csm/types/OrderHistory";
import { Link, Typography } from "@mui/material";
import dayjs from "dayjs";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import DetailModal from "./OrderHistoryDetail/DetailModal";

const OrderHistory = () => {
  const { messages } = useIntl();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] =
    useState<SaleOrderDataTypeInterface | null>(null);

  const {
    loading,
    orderHistories,
    orderHistoriesCount,
    page,
    onPageChange,
    queryParams
  } = useOrderHistoryList({
    permittedRole: [
      RoutePermittedRoleExport.MasterUser,
      RoutePermittedRoleWrite.MasterUser
    ]
  });

  const handleViewDetail = (item: SaleOrderDataTypeInterface) => {
    setSelectedItem(item);
    setOpen(true);
  };

  const methods = useForm({
    defaultValues: {
      dateFrom: null,
      dateTo: null,
      orderType: [],
      orderStatus: [],
      paymentStatus: []
    }
  });
  const handleFormSubmit = (data) => {
    let sale_order_type: string | string[] | null =
      data?.orderType?.length === 1 ? data?.orderType[0] : null;
    if (sale_order_type) {
      sale_order_type = [data?.orderType[0], "partial"];
    }
 
    queryParams.value = {
      start_date: data?.dateFrom
        ? dayjs(data?.dateFrom).format("YYYY-MM-DD")
        : null,
      end_date: data?.dateTo
        ? dayjs(data?.dateTo).add(1, "day").format("YYYY-MM-DD")
        : null,
      sale_order_type: sale_order_type,
      pay_status: data?.paymentStatus,
      delivery_status: data?.orderStatus
    };
    page.value = 0;
  };

  return (
    <Container
      title={messages["sidebar.orderHistory"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <HistoryHeader
        page={page.value}
        pageCount={orderHistoriesCount}
        handlePageChange={onPageChange}
        onFilter={methods.handleSubmit(handleFormSubmit)}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.orderHistory"].toString()}`,
          tableData: orderHistories.map((order) => ({
            [messages["table.orderHistoryList.orderDate"].toString()]:
              order.orderDate,
            [messages["table.orderHistoryList.transactionCode"].toString()]:
              order.transactionCode,
            [messages["table.orderHistoryList.orderCode"].toString()]:
              order.orderCode,
            [messages["table.orderHistoryList.customerCode"].toString()]:
              order.customerCode,
            [messages["table.orderHistoryList.customerName"].toString()]:
              order.customerName,
            [messages["table.orderHistoryList.customerPhone"].toString()]:
              order.customerPhone,
            [messages["table.orderHistoryList.deliveryAddress"].toString()]:
              order.deliveryAddress,
            [messages["table.orderHistoryList.orderType"].toString()]:
              order.orderType,
            [messages["table.orderHistoryList.orderStatus"].toString()]:
              order.orderStatus,
            [messages["table.orderHistoryList.paymentStatus"].toString()]:
              order.paymentStatus,
            [messages["table.orderHistoryList.totalOrderAmount"].toString()]:
              String(order?.totalOrderAmount || ""),
            [messages["table.orderHistoryList.orderDiscount"].toString()]:
              String(order?.orderDiscount || ""),
            [messages["table.orderHistoryList.amountPaid"].toString()]: String(
              order?.amountPaid || ""
            ),
            [messages["table.orderHistoryList.totalPayment"].toString()]:
              String(order?.totalPayment || ""),
            [messages["table.orderHistoryList.orderCreator"].toString()]:
              order.orderCreator
          }))
        }}
      >
        <OrderHistoryHeader control={methods.control} />
      </HistoryHeader>
      <AppTableContainer>
        <CoreTable
          loading={loading}
          tableName="orderHistoryList"
          tableData={orderHistories}
          isStop={false}
          showRemove={false}
          isViewDetail={true}
          showEdit={false}
          isOrderAction
          onViewDetail={(item) => {
            handleViewDetail(item);
          }}
          defaultValue={{
            serialNumber: 0,
            orderDate: "",
            transactionCode: "",
            orderCode: "",
            customerCode: "",
            customerName: "",
            customerPhone: "",
            deliveryAddress: "",
            orderType: "",
            orderStatus: "",
            paymentStatus: "",
            totalOrderAmount: "",
            orderDiscount: "",
            amountPaid: "",
            totalPayment: "",
            orderCreator: ""
          }}
          customColumns={{
            serialNumber: {
              cell: (info) => {
                const index = page.value * 10 + info.row.index + 1;
                return (
                  <Link
                    sx={{
                      textDecoration: "none",
                      color: "rgb(17, 24, 39)"
                    }}
                  >
                    {index}
                  </Link>
                );
              }
            },
            totalOrderAmount: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.totalOrderAmount}
                  </Typography>
                );
              }
            },
            orderDiscount: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.orderDiscount}
                  </Typography>
                );
              }
            },
            totalPayment: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.totalPayment}
                  </Typography>
                );
              }
            },
            amountPaid: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.totalPayment}
                  </Typography>
                );
              }
            }
          }}
        />
      </AppTableContainer>
      <DetailModal
        orderHistoryDataItem={selectedItem}
        handleClose={() => setOpen(false)}
        open={open}
      />
    </Container>
  );
};

export default OrderHistory;
