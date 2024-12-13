import AppAnimate from "@crema/components/AppAnimate";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import useProductDetail from "@crema/hooks/products/useProductDetail";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Status } from "@csm/constants/AppEnums";
import { Box, Divider, Typography } from "@mui/material";
import { useEffect } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import DescDetail from "./components/DescDetail";
import InfoDetail from "./components/InfoDetail";
import ImageUploadProduct from "./ImageUploadProduct";

const ProductDetail = () => {
  const { messages } = useIntl();
  const navigator = useNavigate();
  const {
    data: productProd,
    units,
    updateProduct,
    tempImageList
  } = useProductDetail();

  const methods = useForm<ProductDataInterface>({
    defaultValues: {
      SKU: productProd.SKU,
      name: productProd?.name,
      source: productProd?.source,
      type: productProd?.type,
      category: productProd?.category,
      subCategory: productProd?.subCategory,
      unit: productProd?.unit ?? "",
      status: productProd?.status ?? Status.active,
      description: productProd?.description,
      ingredients: productProd?.ingredients,
      usageInstructions: productProd?.usageInstructions,
      storageInstructions: productProd?.storageInstructions,
      packaging: productProd?.packaging,
      expiryDate: productProd?.expiryDate,
      warningInfo: productProd?.warningInfo,
      shippingInfo: productProd?.shippingInfo,
      price: productProd?.price,
      tag: productProd?.tag ?? []
    }
  });

  useEffect(() => {
    if (productProd)
      methods.reset({
        ...productProd,
        unit: productProd.unit ? productProd.unit : undefined
      });
  }, [productProd]);

  const onSubmit: SubmitHandler<ProductDataInterface> = async (data) => {
    updateProduct(data);
  };

  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <Box display={"flex"} justifyContent={"space-between"}>
        <Box
          component="h2"
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD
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
          fontSize: 20,
          fontWeight: Fonts.BOLD
        }}
      ></Box>
      <AppsContainer
        fullView
        sxStyle={{
          margin: {
            xl: -7
          }
        }}
        title={messages["sidebar.data.ProductDetailInfo"] as string}
      >
        <AppsHeader>
          <Typography fontSize={20} fontWeight={Fonts.SEMI_BOLD}>
            {productProd?.name}
          </Typography>
        </AppsHeader>
        <AppsContent
          sx={{
            paddingTop: 2.5,
            paddingBottom: 2.5
          }}
        >
          <Box
            display="flex"
            flexDirection={{
              xs: "column",
              md: "row"
            }}
            p="25px"
            height="100%"
          >
            <ImageUploadProduct
              tempImageList={tempImageList}
              defaultImg={productProd?.img}
            />

            <FormProvider {...methods}>
              <Box flex={1}>
                <InfoDetail methods={methods} unitsOptions={units} />
                <Divider
                  orientation="horizontal"
                  sx={{
                    marginY: "20px"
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
  );
};

export default ProductDetail;
