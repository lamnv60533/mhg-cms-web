import AppAnimate from "@crema/components/AppAnimate";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import ImageSlider from "@csm/components/ImageSlider";
import InfoContainer from "@csm/components/InfoContainer";
import { Box, Divider, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const ProductDetail = () => {
  const { messages } = useIntl();
  const navigator = useNavigate();
  const orderData: ProductDataInterface = {
    id: 1,
    name: "Sản phẩm 1",
    stockNumber: "123456",
    SKU: "SP-01",
    description: "Apple iPhone 11 Pro Max",
    price: (20000).toLocaleString(),
    category: "Bánh mì",
    subCategory: "Đồ ăn nhanh",
    unit: "Gói",
  };

  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <Box
        component="h2"
        sx={{
          mb: 4,
          fontSize: 20,
          fontWeight: Fonts.BOLD,
        }}
      >
        <IntlMessages
          id="sidebar.ecommerce.productDetail"
          onBack={() => navigator(-1)}
        />
      </Box>
      <AppsContainer
        title={messages["sidebar.data.ProductDetailInfo"] as string}
      >
        <AppsHeader>
          <Typography fontSize={20} fontWeight={Fonts.SEMI_BOLD}>
            {orderData.name}
          </Typography>
        </AppsHeader>
        <AppsContent
          sx={{
            paddingTop: 2.5,
            paddingBottom: 2.5,
          }}
        >
          <Box
            display="flex"
            flexDirection={{
              xs: "column",
              md: "row",
            }}
            p="25px"
            height="100%"
          >
            <Box width={308}>
              <ImageSlider
                images={[
                  "https://d11xfkb8em09wa.cloudfront.net/h6.png",
                  "https://d11xfkb8em09wa.cloudfront.net/h5.png",
                ]}
              />
            </Box>
            <Box flex={1} display="flex" flexDirection="column">
              <InfoContainer
                title="Thông tin chung"
                items={[
                  {
                    name: "Nguồn gốc",
                    value: "Vũng Tàu - Việt Nam",
                  },
                  {
                    name: "Quy cách đóng gói",
                    value:
                      "Đóng gói 500gr/gói. Hút chân không.\r\nKhông chất bảo quản.\r\n1 kg chả đủ khẩu phần ăn cho 5 người lớn cho 1 bữa",
                  },
                  {
                    name: "Loại sản phẩm",
                    value: "Loại sản phẩm",
                  },
                  {
                    name: "Ngành hàng",
                    value: "Đồ ăn nhanh",
                  },
                  {
                    name: "Ngành hàng con",
                    value: "Bánh mì",
                  },
                ]}
              />
              <Divider
                orientation="horizontal"
                sx={{
                  marginY: "20px",
                }}
                flexItem
              />
              <InfoContainer
                paddingBottom="25px"
                title="Mô tả sản phẩm"
                items={[
                  {
                    name: "Thành phần",
                    value:
                      "Cá biển (cá mối) 98%, dầu thực vật, hành tím, muối, đường, tỏi, tiêu, chất điều vị (INS 621).",
                  },
                  {
                    name: "Hướng dẫn sử dụng",
                    value: "Chiên hoặc hấp chín trước khi sử dụng.",
                  },
                  {
                    name: "Hướng dẫn bảo quản",
                    value:
                      "Bảo quản ở nhiệt độ -5 C – 0 C, tránh ánh nắng trực tiếp.",
                  },
                  {
                    name: "Hạn sử dụng",
                    value: "30 ngày kể từ ngày sản xuất.",
                  },
                  {
                    name: "Thông tin cảnh báo",
                    value: "Không sử dụng sản phẩm quá hạn sử dụng.",
                  },
                  {
                    name: "Thông tin giao hàng",
                    value:
                      "Thứ 2 - Thứ 6, \r\nChỉ giao nội thành HCM trong giờ hành chính",
                  },
                ]}
              />
            </Box>
          </Box>
        </AppsContent>
      </AppsContainer>
    </AppAnimate>
  );
};

export default ProductDetail;
