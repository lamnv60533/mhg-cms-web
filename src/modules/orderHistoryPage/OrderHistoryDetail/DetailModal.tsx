import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { SaleOrderDataTypeInterface } from "@csm/types/OrderHistory";
import { Box, Link, Modal, Typography } from "@mui/material";
import { Image, MapPinLine, PhoneCall } from "@phosphor-icons/react";
import { useState } from "react";
import { useIntl } from "react-intl";
import DetailTable from "./DetailTable";

const DetailModal = ({
  orderHistoryDataItem,
  open,
  handleClose
}: {
  orderHistoryDataItem?: SaleOrderDataTypeInterface;
  open: boolean;
  handleClose: () => void;
}) => {
  const { messages } = useIntl();
  const [openBillImage, setOpenBillImage] = useState(false);

  const handleOpenBillImage = () => {
    setOpenBillImage(true);
  };

  const handleCloseBillImage = () => {
    setOpenBillImage(false);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: "1000px",
            maxHeight: "100vh",
            overflowY: "auto",
            bgcolor: "background.paper",
            boxShadow: 24,
            borderRadius: "10px",
            "@media (max-width: 1000px)": {
              width: "calc(100% - 50px)"
            }
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              py: 5,
              px: 8
            }}
          >
            <Typography id="modal-title" variant="h4">
              <IntlMessages id="modal.orderHistoryDetail.title" />
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 5,
              px: 8
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2
              }}
            >
              <Typography sx={{ color: "#FAA31B", fontSize: "28px" }}>
                {orderHistoryDataItem?.customerName || ""}
              </Typography>
              <Typography>
                <PhoneCall /> {orderHistoryDataItem?.customerPhone || ""}
              </Typography>
              <Typography>
                <MapPinLine /> {orderHistoryDataItem?.deliveryAddress || ""}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                flexDirection: "column",
                textAlign: "right",
                gap: 5
              }}
            >
              <Typography sx={{ color: "#626C70" }}>
                {messages["table.orderHistoryList.orderCode"] as string}:{" "}
                <span style={{ color: "black" }}>
                  {orderHistoryDataItem?.orderCode || ""}
                </span>
              </Typography>
              <Typography sx={{ color: "#626C70" }}>
                {messages["modal.orderHistoryDetail.orderDate"] as string}:{" "}
                <span style={{ color: "black" }}>
                  {orderHistoryDataItem?.orderDate || ""}
                </span>
              </Typography>
              <Typography sx={{ color: "#626C70" }}>
                {messages["table.orderHistoryList.orderStatus"] as string}:{" "}
                <span style={{ color: "black" }}>
                  {orderHistoryDataItem?.orderStatus || ""}
                </span>
              </Typography>
              <Typography sx={{ color: "#626C70" }}>
                {messages["table.orderHistoryList.paymentsStatus"] as string}:{" "}
                <span style={{ color: "black" }}>
                  {orderHistoryDataItem?.paymentStatus || ""}
                </span>
              </Typography>
            </Box>
          </Box>
          {orderHistoryDataItem?.billImage && (
            <Box
              sx={{
                px: 8,
                py: 2,
                display: "flex",
                alignItems: "center",
                gap: 1
              }}
            >
              <Image size={20} color="#626C70" />
              <Link
                component="button"
                onClick={handleOpenBillImage}
                sx={{
                  color: "#1976d2",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "14px",
                  "&:hover": {
                    color: "#1565c0"
                  }
                }}
              >
                Xem hình ảnh hóa đơn
              </Link>
            </Box>
          )}
          {orderHistoryDataItem?.products &&
          orderHistoryDataItem.products.length > 0 ? (
            <DetailTable products={orderHistoryDataItem.products} />
          ) : (
            ""
          )}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Box
              sx={{
                textAlign: "right",
                marginRight: 10,
                mt: 2,
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: 5
              }}
            >
              <Typography sx={{ fontWeight: "normal" }}>
                {messages["modal.orderHistoryDetail.grandTotal"] as string}:{" "}
              </Typography>
              <Typography sx={{ fontWeight: "normal" }}>
                {orderHistoryDataItem?.totalOrderAmount || ""}
              </Typography>
              <Typography sx={{ fontWeight: "normal" }}>
                {messages["modal.orderHistoryDetail.orderDiscount"] as string}:{" "}
              </Typography>
              <Typography sx={{ fontWeight: "normal" }}>
                {orderHistoryDataItem?.orderDiscount || ""}
              </Typography>
              <Typography sx={{ fontWeight: "bold", color: "black" }}>
                {messages["table.orderHistoryList.totalPayment"] as string}:{" "}
              </Typography>
              <Typography sx={{ fontWeight: "bold", color: "orange" }}>
                {orderHistoryDataItem?.totalPayment || ""}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center"
            }}
          >
            <ButtonRound
              style={{
                marginTop: "20px",
                width: 200,
                height: 45,
                marginBottom: "20px"
              }}
              onClick={handleClose}
              customVariant="secondary"
            >
              <IntlMessages id="common.close" />
            </ButtonRound>
          </Box>
        </Box>
      </Modal>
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
              src={orderHistoryDataItem?.billImage}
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
    </>
  );
};

export default DetailModal;
