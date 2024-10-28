import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import ButtonRound from "@csm/components/Button/ButtonRound"
import UIDatePicker from "@csm/form-components/UIDatePicker"
import UIInput from "@csm/form-components/UIInput"
import UISelect from "@csm/form-components/UISelect"
import { Box } from "@mui/material"
import { Controller, FormProvider } from "react-hook-form"
import { useIntl } from "react-intl"
import { useLocation } from "react-router-dom"
import { usePointsForm } from "../../../hooks/points/usePointsForm"
import { defaultPoints, optionStatus } from "../../../utils/constant"

interface PointsTypeCreateProps {
  isEdit: boolean
}

const optionSubIndustry = [
  {
    label: "Ngành hàng con 1",
    value: "Ngành hàng con 1",
  },
  {
    label: "Ngành hàng con 2",
    value: "Ngành hàng con 2",
  },
  {
    label: "Ngành hàng con 3",
    value: "Ngành hàng con 3",
  },
]

const optionMethod = [
  {
    label: "Chiết khấu trên tổng đơn hàng",
    value: "Chiết khấu trên tổng đơn hàng",
  },
]

const PointsCreate = ({ isEdit }: PointsTypeCreateProps) => {
  const location = useLocation()
  const { pointsProp } = location.state || {}
  const defaultValues = isEdit ? pointsProp : defaultPoints
  const { messages } = useIntl()
  const { methods, handleBack, onSubmit } = usePointsForm({ defaultValues })

  return (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD,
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
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                name="method"
                options={optionMethod}
                label={`${messages["points.form.method"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            name="subIndustry"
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
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIDatePicker
                label={`${messages["points.form.dateFrom"] as string}`}
                fieldState={fieldState}
                field={field}
              />
            )}
          />
          <Controller
            name="dateTo"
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
            name="money"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["points.form.money"] as string}`}
                placeholder={messages["points.form.money"] as string}
              />
            )}
          />
          <Controller
            name="point"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["points.form.point"] as string}`}
                placeholder={messages["points.form.point"] as string}
              />
            )}
          />
          <Controller
            name="status"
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
        </Box>
      </FormProvider>
    </Box>
  )
}

export default PointsCreate
