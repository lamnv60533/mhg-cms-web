import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Status } from "@csm/constants/AppEnums";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { SurveyTable } from "@csm/types/survey/SurveyType";
import { Box } from "@mui/material";
import { useMemo } from "react";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation } from "react-router-dom";
import useSurvey from "../../../hooks/survey/useSurvey";
import { defaultSurveyInfo, optionStatus } from "../../../utils/constant";
import FormContainer from "../components/FormContainer";

interface SurveyFormProps {
  isEdit?: boolean;
  permittedRole?: string[] | string;
}

const SurveyForm = ({ isEdit, permittedRole }: SurveyFormProps) => {
  const { data: surveyKind } = useCommonGetList<SurveyTable, SurveyTable>({
    url: "/kind-survey",
    mapData: (item) => {
      return {
        id: item.id,
        name: item.name,
        status: item.status
      };
    },
    permittedRole
  });

  const optionSurveyKind = useMemo(() => {
    return surveyKind
      .filter((item) => item.status === Status.active)
      .map((item) => ({
        value: item.id,
        label: item.name
      }));
  }, [surveyKind]);

  const location = useLocation();
  const { surveyProp } = location.state || {};
  const defaultValues = isEdit ? surveyProp : defaultSurveyInfo;
  const { messages } = useIntl();
  const {
    methods,
    handleBack,
    surveyData,
    setSurveyData,
    handleChangeQuestion,
    handleChangeType,
    handleAddAnswer,
    handleUpdateOtherAnswer,
    handleChangeAnswer,
    handleAddQuestion,
    handleSubmit,
    handleDeleteAnswer,
    handleRequired,
    handleDeleteQuestion,
    handleCopyQuestion,
    handleChangeUrl,
    handleShowUrl
  } = useSurvey({ valueSurveys: defaultValues, isEdit });

  return (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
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
            id={`${isEdit ? "survey.editInfo.title" : "survey.createInfo.title"}`}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            {messages["common.cancel"] as string}
          </ButtonRound>
          <ButtonRound
            onClick={methods.handleSubmit(handleSubmit)}
            customVariant="primary"
          >
            {messages["common.save"] as string}
          </ButtonRound>
        </Box>
      </Box>
      <FormProvider {...methods}>
        <Box
          component="form"
          onSubmit={methods.handleSubmit(handleSubmit)}
          display={"grid"}
          gridTemplateColumns={"repeat(3, 1fr)"}
          gap={5}
          padding={"40px 28px 80px"}
          bgcolor={"#fff"}
          borderRadius={2}
          mb="18px"
        >
          <Controller
            name="name"
            rules={{ required: "Trường này bắt buộc nhập" }}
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
            name="describe"
            rules={{ required: "Trường này bắt buộc nhập" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["survey.create.describe"] as string}`}
                placeholder={messages["survey.create.describe"] as string}
              />
            )}
          />
          <Controller
            name="typeSurvey"
            rules={{ required: "Trường này bắt buộc chọn" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                options={optionSurveyKind}
                defaultValueName={surveyProp?.kind_survey?.name}
                label={`${messages["survey.create.type"] as string}`}
                {...field}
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
                placeholder={messages["survey.create.note"] as string}
              />
            )}
          />
          <Controller
            name="link_thumbnail"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label="Link thumbnail"
                placeholder="Nhập link thumbnail"
              />
            )}
          />
        </Box>
      </FormProvider>
      <FormContainer
        surveyData={surveyData}
        handleUpdateOtherAnswer={handleUpdateOtherAnswer}
        setSurveyData={setSurveyData}
        handleChangeQuestion={handleChangeQuestion}
        handleChangeType={handleChangeType}
        handleAddAnswer={handleAddAnswer}
        handleChangeAnswer={handleChangeAnswer}
        handleAddQuestion={handleAddQuestion}
        handleDeleteAnswer={handleDeleteAnswer}
        handleRequired={handleRequired}
        handleDeleteQuestion={handleDeleteQuestion}
        handleCopyQuestion={handleCopyQuestion}
        handleChangeUrl={handleChangeUrl}
        handleShowUrl={handleShowUrl}
      />
    </Box>
  );
};

export default SurveyForm;
