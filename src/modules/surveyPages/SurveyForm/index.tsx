import { Box } from "@mui/material"
import FormContainer from "../components/FormContainer"
import IntlMessages from "@crema/helpers/IntlMessages"
import { Fonts } from "@crema/constants/AppEnums"
import { messages } from "@crema/mockapi/fakedb"
import ButtonRound from "@csm/components/Button/ButtonRound"
import { Controller, FormProvider, useForm } from "react-hook-form"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"
import SelectionSearch from "@csm/components/Selection/SelectionSearch"
import { bankList } from "../../../utils/constant"
import UIInput from "../../settingPages/components/UIInput"
import UISelect from "../../settingPages/components/UISelect"

const SurveyForm = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()
  const methods = useForm()

  const handleBack = () => {
    navigate(-1)
  }

  const onSubmit = (data) => {
    console.log(data)
  }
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
          <IntlMessages id="survey.create.title" onBack={handleBack} />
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
            name="survey"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                name="survey"
                options={[
                  {
                    value: "active",
                    label: "Đang hoạt động",
                  },
                  {
                    value: "inactive",
                    label: "Ngưng sử dụng",
                  },
                ]}
                label={`${messages["survey.create.survey"] as string}`}
              />
            )}
          />
          <Controller
            name="description"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.description"] as string}`}
                placeholder={messages["survey.create.description"] as string}
              />
            )}
          />
          <Controller
            name="type"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.type"] as string}`}
                placeholder={messages["survey.create.type"] as string}
              />
            )}
          />
          <Controller
            name="status"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                name="status"
                options={[
                  {
                    value: "active",
                    label: "Đang hoạt động",
                  },
                  {
                    value: "inactive",
                    label: "Ngưng sử dụng",
                  },
                ]}
                label={`${messages["survey.create.status"] as string}`}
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
                placeholder={messages["survey.create.note"] as string}
              />
            )}
          />
        </Box>
      </FormProvider>
      <FormContainer />
    </Box>
  )
}

export default SurveyForm
