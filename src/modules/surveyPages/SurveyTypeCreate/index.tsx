import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import ButtonRound from "@csm/components/Button/ButtonRound"
import UIInput from "@csm/form-components/UIInput"
import UISelect from "@csm/form-components/UISelect"
import { Box } from "@mui/material"
import { Controller, FormProvider } from "react-hook-form"
import { useIntl } from "react-intl"
import { useLocation } from "react-router-dom"
import { useSurveyTypeForm } from "../../../hooks/survey/useSurveyTypeForm"
import { defaultSurveyType, optionStatus } from "../../../utils/constant"

interface SurveyTypeCreateProps {
  isEdit: boolean
}

const SurveyTypeCreate = ({ isEdit }: SurveyTypeCreateProps) => {
  const location = useLocation()
  const { surveyProp } = location.state || {}
  const defaultValues = isEdit
    ? { ...surveyProp, status: surveyProp.status ? "active" : "inactive" }
    : defaultSurveyType
  const { messages } = useIntl()
  const { methods, handleBack, onSubmit } = useSurveyTypeForm({ defaultValues })

  return (
    <Box>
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
            id={`${isEdit ? "survey.edit.title" : "survey.create.title"}`}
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
            name="name"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.survey"] as string}`}
                placeholder={messages["survey.create.survey"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="describe"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.describe"] as string}`}
                placeholder={
                  messages["survey.create.describe.placeholder"] as string
                }
              />
            )}
          />
          <Controller
            name="status"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                name="status"
                options={optionStatus}
                label={`${messages["survey.create.status"] as string}`}
                {...field}
              />
            )}
          />
          <Controller
            name="note"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.note"] as string}`}
                placeholder={
                  messages["survey.create.note.placeholder"] as string
                }
              />
            )}
          />
        </Box>
      </FormProvider>
    </Box>
  )
}

export default SurveyTypeCreate
