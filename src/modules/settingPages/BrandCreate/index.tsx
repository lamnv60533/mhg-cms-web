import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import { Box } from "@mui/material";
import { FormProvider, Controller, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const BrandCreate = ({ isEdit }: { isEdit: boolean }) => {
  const { messages } = useIntl();
  const navigate = useNavigate();

  const onSubmit = () => {};

  const methods = useForm();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <>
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
            id={`settings.brand.${isEdit ? "edit" : "create"}`}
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
        >
          <Controller
            name="subCategoryCode"
            rules={{}}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["settings.brand.code"] as string}`}
                placeholder={messages["settings.brand.code"] as string}
              />
            )}
          />
          <Controller
            name="subCategoryName"
            rules={{}}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["settings.brand.name"] as string}`}
                placeholder={messages["settings.brand.name"] as string}
              />
            )}
          />
        </Box>
      </FormProvider>
    </>
  );
};

export default BrandCreate;
