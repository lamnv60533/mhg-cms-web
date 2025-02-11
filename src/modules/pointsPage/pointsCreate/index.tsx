import AppLoader from "@crema/components/AppLoader";
import LocationSelectedGroup from "@crema/components/LocationSelection/LocationSelectedGroup";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { subCategories } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Label } from "@csm/form-components/UI.styles";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { useMemo } from "react";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation } from "react-router-dom";
import { usePointsForm } from "../../../hooks/points/usePointsForm";
import { useRankingClassify } from "../../../hooks/ranking/useRankingClassify";
import { defaultPoints, optionStatus } from "../../../utils/constant";

interface PointsTypeCreateProps {
  isEdit: boolean;
}
enum PointAccumulationMethod {
  DISCOUNT_ON_TOTAL_ORDER = "DISCOUNT_ON_TOTAL_ORDER",
  BY_CAMPAIGN = "BY_CAMPAIGN",
  BIRTH_DAY = "BIRTH_DAY"
}
export const optionMethod = {
  [PointAccumulationMethod.DISCOUNT_ON_TOTAL_ORDER]: {
    label: "Chiết khấu trên tổng đơn hàng",
    value: PointAccumulationMethod.DISCOUNT_ON_TOTAL_ORDER,
    applyMoney: true
  },
  [PointAccumulationMethod.BY_CAMPAIGN]: {
    label: "Chiết khấu theo chiến dịch",
    value: PointAccumulationMethod.BY_CAMPAIGN,
    applyMoney: true,
    optionalMoney: true
  },
  [PointAccumulationMethod.BIRTH_DAY]: {
    label: "Sinh nhật",
    value: PointAccumulationMethod.BIRTH_DAY,
    addDirect: true
  }
};

const PointsCreate = ({ isEdit }: PointsTypeCreateProps) => {
  const location = useLocation();
  const { pointsProp } = location.state || {};
  const defaultValues = isEdit ? pointsProp : defaultPoints;
  const { messages } = useIntl();
  const { methods, handleBack, onSubmit, areas, productTypes, initLoading } =
    usePointsForm({
      defaultValues,
      isEdit
    });
  const currentMethod = methods.watch("method");
  const { data: rankingList, loading } = useRankingClassify();
  const optionSubIndustry = subCategories.value.map((item) => ({
    label: item.name,
    value: item.id
  }));

  const optionRanking = rankingList.map((item) => ({
    label: item.name,
    value: item.id
  }));

  const defaultLocation = useMemo(() => {
    //Get all district of each province
    if (areas.value) {
      return Object.values(areas.value ?? {}).reduce((acc, cur) => {
        return [...acc, ...Object.values(cur ?? {}).flat()];
      }, []);
    }
    return [];
  }, [JSON.stringify(areas.value)]);
  return loading || initLoading ? (
    <AppLoader />
  ) : (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD
          }}
        >
          <IntlMessages
            id={`${isEdit ? "points.form.edit" : "points.form.create"}`}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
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
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="title"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["points.form.title"] as string}`}
                placeholder={messages["points.form.title"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="present"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["points.form.present"] as string}`}
                placeholder={messages["points.form.present"] as string}
              />
            )}
          />
          <Controller
            name="method"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                name="method"
                options={Object.values(optionMethod)}
                label={`${messages["points.form.method"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            name="subIndustry"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                options={optionSubIndustry}
                label={`${messages["points.form.subIndustry"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            name="dateFrom"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIDatePicker
                label={`${messages["points.form.dateFrom"] as string}`}
                fieldState={fieldState}
                field={field}
                format="DD/MM/YYYY"
              />
            )}
          />
          <Controller
            name="dateTo"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIDatePicker
                label={`${messages["points.form.dateTo"] as string}`}
                fieldState={fieldState}
                field={field}
              />
            )}
          />
          <Controller
            name="ranking_id"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                options={optionRanking}
                label={"Loại xếp hạng"}
                {...field}
              />
            )}
          />

          <Controller
            name="point"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isDouble
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["points.form.point"] as string}`}
                placeholder={messages["points.form.point"] as string}
              />
            )}
          />
          {optionMethod[currentMethod]?.applyMoney && (
            <Controller
              name="money"
              rules={{
                required: optionMethod[currentMethod].optionalMoney
                  ? undefined
                  : "Trường này bắt buộc nhập",
                min: { value: 1, message: "Số tiền phải lớn hơn 0" }
              }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIInput
                  isNumber
                  field={field}
                  isAsterisk={!optionMethod[currentMethod].optionalMoney}
                  fieldState={fieldState}
                  label={`${messages["points.form.money"] as string}`}
                  placeholder={messages["points.form.money"] as string}
                />
              )}
            />
          )}
          {optionMethod[currentMethod]?.applyMoney && (
            <Controller
              name="min_order_amount"
              control={methods.control}
              rules={{
                min: { value: 1, message: "Số tiền phải lớn hơn 0" }
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  isNumber
                  field={field}
                  fieldState={fieldState}
                  label={`${messages["points.form.minimum_money"] as string}`}
                  placeholder={messages["points.form.minimum_money"] as string}
                />
              )}
            />
          )}
          <Controller
            name="status"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                name="method"
                options={optionStatus}
                label={`${messages["points.form.status"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            name="product_category"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                name="method"
                multiple
                options={[
                  { label: "Tất cả", value: "0" },
                  ...(productTypes.value ?? []).map((item) => ({
                    label: item.product_properties,
                    value: item.product_properties
                  }))
                ]}
                label={`${messages["product.type"] as string}`}
                {...field}
                onChange={(e) => {
                  if (
                    (e.target.value as string[]).includes("0") &&
                    !field.value.includes("0")
                  ) {
                    field.onChange(["0"]);
                  } else {
                    if (
                      ((e.target.value ?? []) as string[]).length ===
                      productTypes.value?.length
                    ) {
                      field.onChange(["0"]);
                      return;
                    }
                    field.onChange(
                      ((e.target.value ?? []) as string[]).filter(
                        (item) => item !== "0"
                      )
                    );
                  }
                }}
              />
            )}
          />
          <Controller
            name="location"
            control={methods.control}
            rules={{
              required: `${messages["notify.areaApply"] as string} ${messages["superAdmin.user.add.required"] as string}`
            }}
            render={({ field, fieldState }) => (
              <Box>
                <Label>
                  {messages["notify.areaApply"] as string}
                  <span style={{ color: "var(--text-color4)" }}>(*)</span>
                </Label>

                {Object.keys(areas.value ?? {}).map((area, index) => (
                  <LocationSelectedGroup
                    key={`header-${area}`}
                    group={area}
                    value={field.value ?? defaultLocation}
                    groupOptions={areas.value[area] ?? {}}
                    onChange={field.onChange}
                  />
                ))}
                {fieldState.error && (
                  <span style={{ color: "red" }}>
                    {fieldState.error.message}
                  </span>
                )}
              </Box>
            )}
          />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default PointsCreate;
