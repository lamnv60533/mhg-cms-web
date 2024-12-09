import { Fonts } from "@crema/constants/AppEnums";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import { postDataApi } from "@crema/hooks/APIHooks";
import ButtonRound from "@csm/components/Button/ButtonRound";
import SelectionSearch from "@csm/components/Selection/SelectionSearch";
import { Status } from "@csm/constants/AppEnums";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import axios from "axios";
import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";
import { optionStatus } from "../../../utils/constant";

const BankInfoCreate = ({ isEdit }: { isEdit: boolean }) => {
  const { messages } = useIntl();
  const location = useLocation();
  const navigate = useNavigate();
  const { bankProp } = location.state || {};
  const infoViewActionsContext = useInfoViewActionsContext();
  const listBanks = useSignal([]);
  const methods = useForm({
    defaultValues: isEdit
      ? { ...bankProp }
      : {
          bank: "",
          accountNumber: "",
          accountName: "",
          status: Status.active,
          note: ""
        }
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (data: {
    id?: string;
    bank: string;
    accountNumber: string;
    accountName: string;
    status: string;
    note: string;
  }) => {
    try {
      await postDataApi("bank", infoViewActionsContext, {
        id: isEdit ? data?.id : undefined,
        bank: data.bank,
        account_number: data.accountNumber,
        account_name: data.accountName,
        name: data.accountName,
        status: data.status,
        descriptions: data.note,
        logo_url: ""
      });
      navigate("/bank-info");
    } catch (error) {
      console.error(error);
    }
  };

  const fetchBankInfo = async () => {
    try {
      const res = await axios.get("https://api.vietqr.io/v2/banks");
      return res.data.data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  useEffect(() => {
    fetchBankInfo().then((res) => {
      listBanks.value = res;
    });
  }, []);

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
            id={`settings.bank.${isEdit ? "edit" : "create"}`}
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
            name="bank"
            rules={{ required: "Vui lòng nhập tên ngân hàng" }}
            control={methods.control}
            render={({ field, fieldState }) => (
              <SelectionSearch
                isAsterisk
                fieldState={fieldState}
                label={`${messages["settings.bank.bank"] as string}`}
                placeholder={`${messages["settings.bank.bank"] as string}`}
                options={listBanks.value.map((item: any) => ({
                  value: item.name,
                  title: `(${item.short_name}) - ${item.name} - ${item.code}`
                }))}
                field={field}
                onClick={(value) => {
                  field.onChange(value.value);
                }}
              />
            )}
          />
          <Controller
            name="accountNumber"
            rules={{
              required: "Vui lòng nhập số tài khoản",
              maxLength: {
                value: 15,
                message: "Số tài khoản không được vượt quá 15 ký tự"
              },
              pattern: {
                value: /^[0-9]*$/,
                message: "Số tài khoản không hợp lệ"
              }
            }}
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
            name="note"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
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
