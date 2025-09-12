import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { useOrderHistoryList } from "@crema/hooks/orderHistory/useOrderHistoryList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import OrderHistoryHeader from "@csm/components/HistoryHeader/OrderHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { SaleOrderDataTypeInterface } from "@csm/types/OrderHistory";
import { Box, Link, Modal, Typography } from "@mui/material";
import { Image } from "@phosphor-icons/react";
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
  const [openBillImage, setOpenBillImage] = useState(false);
  const [selectedBillImage, setSelectedBillImage] = useState<string>("");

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

  const handleOpenBillImage = (imageUrl: string) => {
    setSelectedBillImage(imageUrl);
    setOpenBillImage(true);
  };

  const handleCloseBillImage = () => {
    setOpenBillImage(false);
    setSelectedBillImage("");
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
            [messages["table.orderHistoryList.billImage"].toString()]:
              order.billImage,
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
              order.totalOrderAmount,
            [messages["table.orderHistoryList.orderDiscount"].toString()]:
              order.orderDiscount,
            [messages["table.orderHistoryList.amountPaid"].toString()]: String(
              order.amountPaid
            ),
            [messages["table.orderHistoryList.totalPayment"].toString()]:
              order.totalPayment,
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
            billImage: "",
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
            billImage: {
              cell: (info) => {
                const imageUrl = info.row.original.billImage;
                if (!imageUrl) {
                  return <Typography>-</Typography>;
                }
                return (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5
                    }}
                  >
                    <Image size={16} color="#626C70" />
                    <Link
                      component="button"
                      onClick={() => handleOpenBillImage(imageUrl)}
                      sx={{
                        color: "#1976d2",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: "13px",
                        "&:hover": {
                          color: "#1565c0"
                        }
                      }}
                    >
                      Xem
                    </Link>
                  </Box>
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

      {/* Modal hiển thị bill image */}
      <Modal
        open={openBillImage}
        onClose={handleCloseBillImage}
        aria-labelledby="bill-image-modal"
        aria-describedby="bill-image-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "auto",
            maxWidth: "90vw",
            maxHeight: "90vh",
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: "10px",
            p: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Hình ảnh hóa đơn
          </Typography>
          <Box
            sx={{
              overflowY: "auto",
              maxHeight: "calc(90vh - 120px)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <img
              src={selectedBillImage}
              alt="Bill"
              style={{
                maxWidth: "100%",
                height: "auto",
                objectFit: "contain"
              }}
            />
          </Box>
          <ButtonRound
            style={{
              marginTop: "20px",
              width: 120,
              height: 40
            }}
            onClick={handleCloseBillImage}
            customVariant="secondary"
          >
            Đóng
          </ButtonRound>
        </Box>
      </Modal>
    </Container>
  );
};

export default OrderHistory;
