import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import SelectionSearch from "@csm/components/Selection/SelectionSearch";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import UIInput from "../../../@csm/form-components/UIInput";
import UISelect from "../../../@csm/form-components/UISelect";
import { bankList } from "../../../utils/constant";

const BankInfoCreate = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      bank: "",
      accountNumber: "",
      accountName: "",
      status: "",
      note: "",
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    console.log(data);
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
            fontWeight: Fonts.BOLD,
          }}
        >
          <IntlMessages id="settings.bank.create" onBack={handleBack} />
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
            name="bank"
            rules={{ required: "Vui lòng chọn ngân hàng" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <SelectionSearch
                isAsterisk={true}
                field={field}
                fieldState={fieldState}
                label={`${messages["settings.bank.bank"]}`}
                placeholder={messages["settings.bank.bank"] as string}
                options={bankList}
              />
            )}
          />
          <Controller
            name="accountNumber"
            rules={{ required: "Vui lòng nhập số tài khoản" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["settings.bank.accountNumber"] as string}`}
                placeholder={messages["settings.bank.accountNumber"] as string}
              />
            )}
          />
          <Controller
            name="accountName"
            rules={{ required: "Vui lòng nhập tên tài khoản" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["settings.bank.accountName"] as string}`}
                placeholder={messages["settings.bank.accountName"] as string}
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
                label={`${messages["settings.bank.status"] as string}`}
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
                isAsterisk
                label={`${messages["settings.bank.note"] as string}`}
                placeholder={messages["settings.bank.note"] as string}
              />
            )}
          />
        </Box>
      </FormProvider>
    </>
  );
};

export default BankInfoCreate;
