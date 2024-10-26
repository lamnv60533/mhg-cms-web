import AppAnimate from "@crema/components/AppAnimate"
import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import { Fonts } from "@crema/constants/AppEnums"
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import IntlMessages from "@crema/helpers/IntlMessages"
import { postDataApi } from "@crema/hooks/APIHooks"
import useProductDetail from "@crema/hooks/products/useProductDetail"
import { ProductDetailInterface } from "@crema/types/models/products/Products"
import ButtonRound from "@csm/components/Button/ButtonRound"
import ImageSlider from "@csm/components/ImageSlider"
import { Status } from "@csm/constants/AppEnums"
import { Box, Button, Divider, Typography } from "@mui/material"
import { useState } from "react"
import { FormProvider, SubmitHandler, useForm } from "react-hook-form"
import { useIntl } from "react-intl"
import { useLocation, useNavigate } from "react-router-dom"
import "slick-carousel/slick/slick-theme.css"
import "slick-carousel/slick/slick.css"
import DescDetail from "./components/DescDetail"
import InfoDetail from "./components/InfoDetail"
import defaultIcon from "/assets/images/Profile.svg"
import uploadIcon from "/assets/images/UploadSimple.svg"

const fakeProduct: ProductDetailInterface = {
  code: "SP001",
  name: "Sản phẩm 1",
  source: "Nguồn gốc",
  type: "Loại 1",
  category: "Đồ ăn nhanh",
  subCategory: "Gà",
  unit: "Cái",
  status: Status.active,
  packaging: "Đóng gói 500gr/gói.",
  ingredients:
    "Cá biển (cá mối) 98%, dầu thực vật, hành tím, muối, đường, tỏi, tiêu, chất điều vị (INS 621).",
  usageInstructions: "Chiên hoặc hấp chín trước khi sử dụng.",
  storageInstructions:
    "Bảo quản ở nhiệt độ -5 C – 0 C, tránh ánh nắng trực tiếp.",
  expiryDate: "30 ngày kể từ ngày sản xuất.",
  warningInfo: "Không sử dụng sản phẩm quá hạn sử dụng.",
  shippingInfo: "Thứ 2 - Thứ 6, Chỉ giao nội thành HCM trong giờ hành chính ",
}

const ProductDetail = () => {
  const location = useLocation()
  const infoViewActionsContext = useInfoViewActionsContext()
  const { messages } = useIntl()
  const navigator = useNavigate()
  const { productProd }: { productProd: ProductDetailInterface } =
    location.state || { productProd: fakeProduct }
  const { data: orderData } = useProductDetail()
  const [selectedImage, setSelectedImage] = useState(defaultIcon)

  // Handle file upload
  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedImage(URL.createObjectURL(file))
    }
  }

  const methods = useForm({
    defaultValues: {
      code: productProd?.code,
      name: productProd?.name,
      source: productProd?.source,
      type: productProd?.type,
      category: productProd?.category,
      subCategory: productProd?.subCategory,
      unit: productProd?.unit,
      status: productProd?.status ?? Status.active,
      packaging: productProd?.packaging,
      ingredients: productProd?.ingredients,
      usageInstructions: productProd?.usageInstructions,
      storageInstructions: productProd?.storageInstructions,
      expiryDate: productProd?.expiryDate,
      warningInfo: productProd?.warningInfo,
      shippingInfo: productProd?.shippingInfo,
    },
  })

  const onSubmit: SubmitHandler<any> = async (data) => {
    console.log({ data })
    // postDataApi("/product-detail", infoViewActionsContext, data)
  }

  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          component="h2"
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD,
          }}
        >
          <IntlMessages
            id="sidebar.ecommerce.productDetail"
            onBack={() => navigator(-1)}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={() => navigator(-1)} customVariant="secondary">
            {messages["common.cancel"] as string}
          </ButtonRound>
          <ButtonRound
            onClick={methods.handleSubmit(onSubmit)}
            customVariant="primary"
          >
            {messages["common.save"] as string}
          </ButtonRound>
        </Box>
      </Box>
      <Box
        component="h2"
        sx={{
          mb: 4,
          fontSize: 20,
          fontWeight: Fonts.BOLD,
        }}
      ></Box>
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
            <Box width={342}>
              <ImageSlider
                images={[
                  "https://d11xfkb8em09wa.cloudfront.net/h6.png",
                  "https://d11xfkb8em09wa.cloudfront.net/h5.png",
                ]}
              />
              <Button
                variant="outlined"
                component="label"
                sx={{
                  mb: 2,
                  mt: "16px",
                  width: "292px",
                  height: "46px",
                  border: "1.5px solid var(--bg-color4)",
                  color: "var(--bg-color4)",
                  borderRadius: "160px",
                }}
                startIcon={<img src={uploadIcon} alt="upload icon" />}
              >
                <IntlMessages id="superAdmin.user.add.imageUpload" />
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </Button>
              <Button
                sx={{
                  mb: 2,
                  mt: "16px",
                  width: "292px",
                  height: "46px",
                  borderRadius: "160px",
                  backgroundColor: "#FDEDED",
                  color: "#E84646",
                  "&:hover": {
                    backgroundColor: "#FDEDED",
                    color: "#E84646",
                  },
                }}
              >
                <IntlMessages id="common.deleteImg" />
              </Button>
              <Box mt="24px" fontSize="14px" width="100%">
                <b>
                  <IntlMessages id="superAdmin.user.add.note" />
                </b>
                <IntlMessages id="superAdmin.user.add.imageNote" />
              </Box>
            </Box>

            <FormProvider {...methods}>
              <Box flex={1}>
                <InfoDetail methods={methods} />
                <Divider
                  orientation="horizontal"
                  sx={{
                    marginY: "20px",
                  }}
                  flexItem
                />

                <DescDetail methods={methods} />
              </Box>
            </FormProvider>
          </Box>
        </AppsContent>
      </AppsContainer>
    </AppAnimate>
  )
}

export default ProductDetail
