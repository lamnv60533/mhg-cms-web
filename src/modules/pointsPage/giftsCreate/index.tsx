import AppLoader from "@crema/components/AppLoader";
import IntlMessages from "@crema/helpers/IntlMessages";
import useProducts from "@crema/hooks/products/useProducts";
import useUnit from "@crema/hooks/products/useUnit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import SelectionSearch from "@csm/components/Selection/SelectionSearch";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { useCallback, useMemo } from "react";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation } from "react-router-dom";
import { useGiftsForm } from "../../../hooks/gifts/useGiftsForm";
import { defaultGifts, optionStatus } from "../../../utils/constant";

const GiftsCreate = ({ isEdit }: { isEdit: boolean }) => {
  const location = useLocation();
  const { giftsProp } = location.state || {};
  const defaultValues = isEdit ? giftsProp : defaultGifts;
  const { messages } = useIntl();
  const { methods, handleBack, onSubmit } = useGiftsForm({
    defaultValues,
    isEdit
  });
  const { data: productsData, loading: loadingProduct } = useProducts();
  const { data: unitData } = useUnit();
  const { setValue } = methods;

  const optionProduct = useMemo(
    () =>
      productsData.map((item) => ({
        title: item?.name || "",
        value: item?.id || ""
      })),
    [productsData]
  );

  const optionUnitConvert = useMemo(
    () =>
      unitData.map((item) => ({
        label: item.name,
        value: item.id
      })),
    [unitData]
  );

  const renderCategory = useCallback(
    (id: string) => {
      const product = productsData.find((item) => item.id === id);
      setValue("industry", product?.category || "");
      setValue("subIndustry", product?.subCategory || "");
    },
    [productsData, setValue]
  );

  return loadingProduct ? (
    <AppLoader />
  ) : (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: "bold"
          }}
        >
          <IntlMessages
            id={`${isEdit ? "gifts.form.edit" : "gifts.form.create"}`}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            {messages["common.cancel"] as string}
          </ButtonRound>
          <ButtonRound onClick={methods.handleSubmit(onSubmit)}>
            {messages["common.save"] as string}
          </ButtonRound>
        </Box>
      </Box>
      <FormProvider {...methods}>
        <Box
          component="form"
          onSubmit={methods.handleSubmit(onSubmit)}
          display={"grid"}
          gridTemplateColumns={"repeat(3, 1fr)"}
          gap={5}
          padding={"40px 28px 80px"}
          bgcolor={"#fff"}
          borderRadius={2}
          mb="18px"
        >
          <Controller
            name="productsId"
            rules={{ required: "Trường này bắt buộc nhập" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <SelectionSearch
                fieldState={fieldState}
                label={`${messages["gifts.form.name"]}`}
                placeholder={messages["gifts.form.name"] as string}
                options={optionProduct}
                field={field}
                onClick={({ value, title }) => {
                  field.onChange(value);
                  renderCategory(value.toString());
                }}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="numberConvert"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                fieldState={fieldState}
                label={`${messages["gifts.form.numberConvert"] as string}`}
                placeholder={messages["gifts.form.numberConvert"] as string}
              />
            )}
          />
          <Controller
            name="unitId"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                options={optionUnitConvert}
                label={`${messages["gifts.form.unitConvert"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="pointConvert"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                fieldState={fieldState}
                label={`${messages["gifts.form.point"] as string}`}
                placeholder={messages["gifts.form.point"] as string}
              />
            )}
          />
          <Controller
            name="industry"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                disabled
                field={field}
                fieldState={fieldState}
                label={`${messages["gifts.form.industry"] as string}`}
                placeholder={messages["gifts.form.industry"] as string}
              />
            )}
          />
          <Controller
            name="subIndustry"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                disabled
                field={field}
                fieldState={fieldState}
                label={`${messages["gifts.form.subIndustry"] as string}`}
                placeholder={messages["gifts.form.subIndustry"] as string}
              />
            )}
          />
          <Controller
            name="status"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                options={optionStatus}
                label={`${messages["gifts.form.status"] as string}`}
                {...field}
              />
            )}
          />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default GiftsCreate;
