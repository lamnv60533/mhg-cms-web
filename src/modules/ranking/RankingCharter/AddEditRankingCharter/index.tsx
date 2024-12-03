import { Fonts } from "@crema/constants/AppEnums";
import { joditConfig } from "@crema/constants/defaultConfig";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import { postDataApi } from "@crema/hooks/APIHooks";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Label } from "@csm/form-components/UI.styles";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { CharterTableType } from "@csm/types/Ranking";
import { Box } from "@mui/material";
import JoditEditor from "jodit-react";
import { useRef } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";
import {
  defaultRankingCharterType,
  optionStatus
} from "../../../../utils/constant";

const AddEditRankingCharter = ({ isEdit }: { isEdit: boolean }) => {
  const editor = useRef(null);
  const navigate = useNavigate();
  const { messages } = useIntl();
  const location = useLocation();
  const { charterProp } = location.state || {};
  const infoViewActionsContext = useInfoViewActionsContext();
  const methods = useForm({
    defaultValues: isEdit ? charterProp : defaultRankingCharterType
  });
  const handleBack = () => navigate("/charter", { replace: true });
  const onSubmit = async (data: CharterTableType) => {
    try {
      await postDataApi("ranking-rule", infoViewActionsContext, {
        id: isEdit ? data?.id : undefined,
        name: data.name,
        description: data.desc,
        duration_in_months: Number(data.month),
        status: data.status
      });
      navigate("/charter");
    } catch (error) {
      console.error(error);
    }
  };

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
            id={`${isEdit ? "charter.edit.title" : "charter.create.title"}`}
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
          gap={5}
          padding={"40px 28px 80px"}
          bgcolor={"#fff"}
          borderRadius={2}
          mb="18px"
        >
          <Box display={"grid"} gridTemplateColumns={"repeat(3, 1fr)"} gap={5}>
            <Controller
              rules={{ required: "Trường này bắt buộc nhập" }}
              name="name"
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  label={`${messages["table.charter.name"] as string}`}
                  placeholder={messages["table.charter.name"] as string}
                />
              )}
            />
            <Controller
              rules={{ required: "Trường này bắt buộc nhập" }}
              name="month"
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIInput
                  isNumber
                  field={field}
                  fieldState={fieldState}
                  label={`${messages["table.charter.month"] as string}`}
                  placeholder={messages["table.charter.month"] as string}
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
                  label={`${messages["table.charter.status"] as string}`}
                  {...field}
                />
              )}
            />
          </Box>
          <Controller
            name="desc"
            control={methods.control}
            render={({ field }) => (
              <Box
                sx={{
                  width: "100%"
                }}
              >
                <Label>
                  <IntlMessages id="table.charter.desc" />
                </Label>
                <JoditEditor ref={editor} config={joditConfig} {...field} />
              </Box>
            )}
          />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default AddEditRankingCharter;
