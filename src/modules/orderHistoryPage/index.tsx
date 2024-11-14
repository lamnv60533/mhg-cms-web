import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useState } from "react";
import { useIntl } from "react-intl";
import DetailModal from "./OrderHistoryDetail/DetailModal";
import { OrderHistoryDataType } from "@csm/types/OrderHistory";
import { useOrderHistoryList } from "@crema/hooks/orderHistory/userOrderHistoryList";
import { RoutePermittedRoleExport, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";

const OrderHistory = () => {
  const { messages } = useIntl();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<OrderHistoryDataType | null>(null);

  const {
    loading,
    orderHistories,
    orderHistoriesCount,
    page,
    onPageChange
  } = useOrderHistoryList({
    permittedRole: [
      RoutePermittedRoleExport.MasterUser, 
      RoutePermittedRoleWrite.MasterUser
    ]
  });


  const handleViewDetail = (item: OrderHistoryDataType) => {
    setSelectedItem(item);
    setOpen(true);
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
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.orderHistory"].toString()}`,
          tableData: orderHistories.map((order) => ({
            [messages["table.orderHistoryList.serialNumber"].toString()]: order.serialNumber,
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
            [messages["table.orderHistoryList.totalOrderAmount"].toString()]: order.totalOrderAmount,
            [messages["table.orderHistoryList.orderDiscount"].toString()]: order.orderDiscount,
            [messages["table.orderHistoryList.amountPaid"].toString()]: order.amountPaid,
            [messages["table.orderHistoryList.totalPayment"].toString()]: order.totalPayment,
            [messages["table.orderHistoryList.orderCreator"].toString()]: order.orderCreator,
          })),
        }}
      />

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
            serialNumber: "",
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
            orderCreator: "",
          }}
        />
      </AppTableContainer>

      <DetailModal
        orderHistoryDataItem={selectedItem}
        handleClose={() => setOpen(false)}
        open={open}
      />

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={orderHistoriesCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default OrderHistory;

