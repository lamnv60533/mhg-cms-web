import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleExport, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { useOrderHistoryList } from "@crema/hooks/orderHistory/useOrderHistoryList";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import OrderHistoryHeader from "@csm/components/HistoryHeader/OrderHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { SaleOrderDataTypeInterface } from "@csm/types/OrderHistory";
import { Hidden, Link } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";
import DetailModal from "./OrderHistoryDetail/DetailModal";
import { useForm } from "react-hook-form";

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

const OrderHistory = () => {
  const { messages } = useIntl();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<SaleOrderDataTypeInterface | null>(null);

  const {
    loading,
    orderHistories,
    orderHistoriesCount,
    page,
    handleSearch,
    onPageChange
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
      orderType: orderTypeData[0].value,
      orderStatus: orderStatusOption[0].value,
      paymentStatus: paymentStatusOption[0].value,
    },
  });

  const handleFormSubmit = (data: any) => {
  };


  return (
    <Container
      title={messages["sidebar.orderHistory"] as string}
      titleStyle={{
        fontSize: 20,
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
            [messages["table.orderHistoryList.orderDate"].toString()]: order.orderDate,
            [messages["table.orderHistoryList.transactionCode"].toString()]: order.transactionCode,
            [messages["table.orderHistoryList.orderCode"].toString()]: order.orderCode,
            [messages["table.orderHistoryList.customerCode"].toString()]: order.customerCode,
            [messages["table.orderHistoryList.customerName"].toString()]: order.customerName,
            [messages["table.orderHistoryList.customerPhone"].toString()]: order.customerPhone,
            [messages["table.orderHistoryList.deliveryAddress"].toString()]: order.deliveryAddress,
            [messages["table.orderHistoryList.orderType"].toString()]: order.orderType,
            [messages["table.orderHistoryList.orderStatus"].toString()]: order.orderStatus,
            [messages["table.orderHistoryList.paymentStatus"].toString()]: order.paymentStatus,
            [messages["table.orderHistoryList.totalOrderAmount"].toString()]: String(order?.totalOrderAmount || ''),
            [messages["table.orderHistoryList.orderDiscount"].toString()]: String(order?.orderDiscount || ''),
            [messages["table.orderHistoryList.amountPaid"].toString()]: String(order?.amountPaid || ''),
            [messages["table.orderHistoryList.totalPayment"].toString()]: String(order?.totalPayment || ''),
            [messages["table.orderHistoryList.orderCreator"].toString()]: order.orderCreator,
          })),
        }}
      >
        <OrderHistoryHeader control={methods.control}/>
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
          onViewDetail={(item) => { handleViewDetail(item) }}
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
            totalOrderAmount: 0,
            orderDiscount: 0,
            amountPaid: 0,
            totalPayment: 0,
            orderCreator: "",
          }}
          customColumns={{
            serialNumber: {
              cell: (info) => {
                const index = (page.value * 10) + info.row.index + 1;
                return (
                  <Link
                    sx={{
                      textDecoration: "none",
                      color: "rgb(17, 24, 39)"
                    }}>
                    {index}
                  </Link>
                )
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
