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

const orderHistoryData: OrderHistoryDataType[] = [
  {
    serialNumber: "003",
    orderDate: "2024-11-04",
    transactionCode: "TX123458",
    orderCode: "ORD78912",
    customerCode: "CUST003",
    customerName: "Lê Minh C",
    customerPhone: "0912345678",
    deliveryAddress: "Số 789, Đường LMN, Quận 5, TP.HCM",
    orderType: "Online",
    orderStatus: "Đang xử lý",
    paymentStatus: "Đã thanh toán",
    totalOrderAmount: "80,000 VND", 
    orderDiscount: "100,000 VND",   
    amountPaid: "80,000 VND",
    totalPayment: "20,000 VND",
    orderCreator: "Admin",
    products: [
      { productName: "Sản phẩm 1", quantity: 1, unit: "Gói", unitPrice: "20,000 VND", totalPrice: "20,000 VND" },
      { productName: "Sản phẩm 2", quantity: 2, unit: "Gói", unitPrice: "30,000 VND", totalPrice: "60,000 VND" },
    ],
  },
  {
    serialNumber: "004",
    orderDate: "2024-11-03",
    transactionCode: "TX123459",
    orderCode: "ORD78913",
    customerCode: "CUST004",
    customerName: "Phan Thanh D",
    customerPhone: "0909876543",
    deliveryAddress: "Số 321, Đường PQR, Quận 7, TP.HCM",
    orderType: "In-store",
    orderStatus: "Đã giao",
    paymentStatus: "Chưa thanh toán",
    totalOrderAmount: "850,000 VND", 
    orderDiscount: "120,000 VND",     
    amountPaid: "730,000 VND",
    totalPayment: "730,000 VND",
    orderCreator: "Admin",
    products: [
      { productName: "Sản phẩm A", quantity: 3, unit: "Hộp", unitPrice: "50,000 VND", totalPrice: "150,000 VND" },
      { productName: "Sản phẩm B", quantity: 1, unit: "Cái", unitPrice: "200,000 VND", totalPrice: "200,000 VND" },
      { productName: "Sản phẩm C", quantity: 5, unit: "Chai", unitPrice: "30,000 VND", totalPrice: "150,000 VND" },
      { productName: "Sản phẩm D", quantity: 2, unit: "Cái", unitPrice: "100,000 VND", totalPrice: "200,000 VND" },
      { productName: "Sản phẩm E", quantity: 4, unit: "Gói", unitPrice: "25,000 VND", totalPrice: "100,000 VND" },
      { productName: "Sản phẩm F", quantity: 3, unit: "Cái", unitPrice: "50,000 VND", totalPrice: "150,000 VND" },
    ],
  },
];


const onPageChange = () => {

};

const OrderHistory = () => {
  const [rowsPerPage, setRowsPerPage] = useState(1)
  const [count, setCount] = useState(1)
  const [page, setPage] = useState(1)
  const { messages } = useIntl();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<OrderHistoryDataType | null>(null);

  const handleViewDetail = (item: OrderHistoryDataType) => {
    setSelectedItem(item);
    console.log("item: " + item.products[0].productName)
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
        page={page}
        pageCount={count}
        handlePageChange={onPageChange}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.orderHistory"].toString()}`,
          tableData: orderHistoryData.map((order) => ({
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
          // loading={loading}
          tableName="orderHistoryList"
          tableData={orderHistoryData}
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
          customColumns={{
            roleName: {
              cell: (info) => (
                <Box
                  sx={{
                    color: "primary.main",
                    display: "inline-block",
                  }}
                >
                  {info.getValue()}
                </Box>
              ),
            },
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
          rowsPerPage={rowsPerPage}
          count={count}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default OrderHistory;

