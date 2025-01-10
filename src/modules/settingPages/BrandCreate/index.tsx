import { Fonts } from "@crema/constants/AppEnums";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import { postDataApi } from "@crema/hooks/APIHooks";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { FormProvider, Controller, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";

const BrandCreate = ({ isEdit }: { isEdit: boolean }) => {
  const { messages } = useIntl();
  const location = useLocation();
  const { BrandProp } = location.state || {};
  const navigate = useNavigate();
  const { user } = useAuthUser();
  const infoViewActionsContext = useInfoViewActionsContext();

  const defaultValues = isEdit
    ? {
        subCategoryCode: BrandProp.code,
        subCategoryName: BrandProp.name,
        created_by: BrandProp.created_by,
        category: BrandProp.categoryId,
      }
    : {
        subCategoryCode: "",
        subCategoryName: "",
        created_by: "",
        category: "",
      };

  const { data: categoryData } = useCommonGetList<any>({
    url: "/category",
    mapData: (item) => {
      return {
        value: item.id,
        label: item?.name || ""
      };
    }
  });

  const onSubmit = async (data: any) => {
    try {
      await postDataApi("/sub-category", infoViewActionsContext, {
        id: isEdit ? BrandProp?.id : undefined,
        async_id: data.subCategoryCode,
        name: data.subCategoryName,
        created_by: user?.displayName ?? "",
        category: {
          id: data.category
        },
      });
      navigate("/brand");
    } catch (error) {
      console.error(error);
    }
  };

  const methods = useForm({ defaultValues });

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
            rules={{ required: "Trường này bắt buộc nhập" }}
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
            rules={{ required: "Trường này bắt buộc nhập" }}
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
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="category"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                isAsterisk
                label={messages["settings.industry"] as string}
                placeholder={messages["settings.industry"] as string}
                options={categoryData}
                {...field}
              />
            )}
          />
        </Box>
      </FormProvider>
    </>
  );
};

export default BrandCreate;
