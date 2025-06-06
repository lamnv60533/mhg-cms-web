import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useAddEditCustomer } from "@crema/hooks/customer/useAddEditCustomer";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { CustomerItem } from "@csm/constants/AppInterfaces";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import {
  Box,
  Checkbox,
  FormControlLabel,
  SelectChangeEvent
} from "@mui/material";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const AddEditCustomer = ({ isEdit }: { isEdit: boolean }) => {
  const navigate = useNavigate();
  const { messages } = useIntl();
  const {
    methods,
    handleBack,
    addEditCustomer,
    locationInfo,
    selectedLocation
  } = useAddEditCustomer();
  const onSubmit = async (data: CustomerItem) => {
    try {
      await addEditCustomer(data);
      navigate("/customer");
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
            id={`${isEdit ? "customer.edit.title" : "customer.create.title"}`}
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
              name="account_name"
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  isAsterisk
                  fieldState={fieldState}
                  label={`${messages["table.customer.name"] as string}`}
                  placeholder={messages["table.customer.name"] as string}
                />
              )}
            />

            <Controller
              rules={{ required: "Trường này bắt buộc nhập" }}
              name="office_tel"
              render={({ field, fieldState }) => (
                <UIInput
                  field={{ ...field, type: "number", inputMode: "numeric" }}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["table.customer.phone"] as string}`}
                  placeholder={messages["table.customer.phone"] as string}
                />
              )}
            />

            <Controller
              rules={{ required: "Trường này bắt buộc nhập" }}
              name="misa_tenant"
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  isAsterisk
                  fieldState={fieldState}
                  options={[
                    { value: "BMMHVN", label: "BMMHVN" },
                    { value: "DUCTRI", label: "Đức Trí" }
                  ]}
                  label={`Misa Tenant`}
                />
              )}
            />
            <Controller
              rules={{ required: "Trường này bắt buộc nhập" }}
              name="billing_address"
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  isAsterisk
                  fieldState={fieldState}
                  label={`${messages["table.customer.address"] as string}`}
                  placeholder={messages["table.customer.address"] as string}
                />
              )}
            />
            <Controller
              name="billing_province"
              control={methods.control}
              rules={{ required: "Trường này bắt buộc nhập" }}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  isAsterisk
                  fieldState={fieldState}
                  options={
                    locationInfo.value.provinces?.map((district) => ({
                      value: district.name,
                      label: district.name
                    })) || []
                  }
                  onChange={(value: SelectChangeEvent<number>) => {
                    field.onChange(value.target.value);
                    const target = locationInfo.value.provinces?.find(
                      (province) => province.name === value.target.value
                    );
                    selectedLocation.value = {
                      ...selectedLocation.value,
                      province: target,
                      district: null,
                      ward: null
                    };
                    locationInfo.value = {
                      ...locationInfo.value,
                      districts: null,
                      wards: null
                    };

                    methods.setValue("billing_district", "");
                    methods.setValue("billing_ward", "");
                  }}
                  label={`${messages["table.customer.province"].toString()}`}
                />
              )}
            />
            <Controller
              name="billing_district"
              control={methods.control}
              rules={{ required: "Trường này bắt buộc nhập" }}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  disabled={!selectedLocation.value.province}
                  isAsterisk
                  fieldState={fieldState}
                  options={
                    locationInfo.value.districts?.map((district) => ({
                      value: district.name,
                      label: district.name
                    })) || []
                  }
                  onChange={(value: SelectChangeEvent<number>) => {
                    field.onChange(value.target.value);
                    const target = locationInfo.value.districts?.find(
                      (district) => district.name === value.target.value
                    );
                    selectedLocation.value = {
                      ...selectedLocation.value,
                      district: target,
                      ward: null
                    };
                    locationInfo.value = {
                      ...locationInfo.value,
                      wards: null // Reset wards when district changes
                    };
                    methods.setValue("billing_ward", ""); // Reset ward field
                  }}
                  label={`${messages["table.customer.district"].toString()}`}
                />
              )}
            />
            <Controller
              name="billing_ward"
              control={methods.control}
              rules={{ required: "Trường này bắt buộc nhập" }}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  isAsterisk
                  disabled={!selectedLocation.value.district}
                  fieldState={fieldState}
                  options={
                    locationInfo.value.wards?.map((ward) => ({
                      value: ward.name,
                      label: ward.name
                    })) || []
                  }
                  onChange={(value: SelectChangeEvent<number>) => {
                    field.onChange(value.target.value);
                    const target = locationInfo.value.wards?.find(
                      (ward) => ward.name === value.target.value
                    );
                    selectedLocation.value = {
                      ...selectedLocation.value,
                      ward: target
                    };
                  }}
                  label={`${messages["table.customer.ward"].toString()}`}
                />
              )}
            />
            <Controller
              name="is_deleted"
              control={methods.control}
              render={({ field, fieldState }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label={"Ngưng hoạt động"}
                />
              )}
            />
          </Box>
        </Box>
      </FormProvider>
    </Box>
  );
};

export default AddEditCustomer;
