import { Fonts } from "@crema/constants/AppEnums";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import { postDataApi } from "@crema/hooks/APIHooks";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { categories, Category } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { BaseResponse } from "@csm/constants/AppInterfaces";
import UIInput from "@csm/form-components/UIInput";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";

const IndustryCreate = ({ isEdit }: { isEdit: boolean }) => {
  const { messages } = useIntl();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthUser();
  const infoViewActionsContext = useInfoViewActionsContext();
  const { IndustryProp } = location.state || {};
  const defaultValues = isEdit
    ? {
        categoryCode: IndustryProp.code,
        categoryName: IndustryProp.name
      }
    : {
        categoryCode: "",
        categoryName: ""
      };

  const methods = useForm({ defaultValues });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (data: any) => {
    try {
      const result = await postDataApi<BaseResponse<Category>>(
        "/category",
        infoViewActionsContext,
        {
          id: isEdit ? IndustryProp?.id : undefined,
          async_id: data.categoryCode,
          name: data.categoryName,
          created_by: isEdit ? IndustryProp?.createBy : user?.displayName
        }
      );
      const newCategory = result.data;
      if (isEdit) {
        categories.value = categories.value.map((item) => {
          if (item.id === IndustryProp.id) {
            return { ...item, ...newCategory };
          }
          return item;
        });
      } else {
        categories.value = [...categories.value, newCategory];
      }

      navigate("/industry");
    } catch (error) {
      console.error(error);
    }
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
            id={`settings.industry.${isEdit ? "edit" : "create"}`}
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
            name="categoryCode"
            control={methods.control}
            rules={{ required: "Trường này bắt buộc nhập" }}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                isAsterisk
                label={`${messages["settings.brand.code"] as string}`}
                placeholder={messages["settings.brand.code"] as string}
              />
            )}
          />
          <Controller
            name="categoryName"
            control={methods.control}
            rules={{ required: "Trường này bắt buộc nhập" }}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["settings.industry.name"] as string}`}
                isAsterisk
                placeholder={messages["settings.industry.name"] as string}
              />
            )}
          />
        </Box>
      </FormProvider>
    </>
  );
};

export default IndustryCreate;
