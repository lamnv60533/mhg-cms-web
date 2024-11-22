import AppAnimate from "@crema/components/AppAnimate";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import useProductDetail from "@crema/hooks/products/useProductDetail";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import ButtonRound from "@csm/components/Button/ButtonRound";
import ImageSlider from "@csm/components/ImageSlider";
import { Status } from "@csm/constants/AppEnums";
import { Box, Button, Divider, Typography } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import { cloneDeep } from "lodash";
import { useEffect } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import DescDetail from "./components/DescDetail";
import InfoDetail from "./components/InfoDetail";
import uploadIcon from "/assets/images/UploadSimple.svg";
import { maxSizeImage } from "../../../utils/constant";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";

const ProductDetail = () => {
  const { messages } = useIntl();
  const { fetchError } = useInfoViewActionsContext();
  const navigator = useNavigate();
  const {
    data: productProd,
    units,
    updateProduct,
    tempImageList,
  } = useProductDetail();
  const imageIndex = useSignal<number>(0);
  // Handle file upload
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log(file.size, maxSizeImage);
      if (file.size <= maxSizeImage) {
        tempImageList.value = [
          ...tempImageList.value,
          {
            images: URL.createObjectURL(file),
            blobs: file,
          },
        ];
        imageIndex.value = tempImageList.value.length;
      } else {
        fetchError({
          message: messages["error.imageSize"] as string,
        })
      }
    }
  };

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
    },
  });

  useEffect(() => {
    if (productProd)
      methods.reset({
        ...productProd,
        unit: productProd.unit ? productProd.unit : undefined,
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
          fontSize: 20,
          fontWeight: Fonts.BOLD,
        }}
      ></Box>
      <AppsContainer
        fullView
        sxStyle={{
          margin: {
            xl: -7,
          },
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
            <Box
              width={342}
              flexDirection="column"
              display="flex"
              alignItems="center"
            >
              <ImageSlider
                index={imageIndex.value}
                afterChange={(index) => (imageIndex.value = index)}
                images={[
                  productProd?.img,
                  ...tempImageList.value.map((item) => item.images ?? item.url),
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
                disabled={tempImageList.value.length >= 10}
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
                disabled={imageIndex.value === 0}
                onClick={() => {
                  const newList = cloneDeep(tempImageList.value);
                  newList.splice(imageIndex.value - 1, 1);
                  tempImageList.value = cloneDeep(newList);
                }}
              >
                <IntlMessages id="common.deleteImg" />
              </Button>
              <Box
                p="16px"
                component={"span"}
                mt="24px"
                fontSize="14px"
                width="100%"
                textAlign="center"
              >
                <b>{messages["superAdmin.user.add.note"] as string}</b>
                {messages["superAdmin.user.add.imageNote"] as string}
              </Box>
            </Box>

            <FormProvider {...methods}>
              <Box flex={1}>
                <InfoDetail methods={methods} unitsOptions={units} />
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
  );
};

export default ProductDetail;
