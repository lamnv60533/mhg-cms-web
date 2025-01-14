import AppGridContainer from "@crema/components/AppGridContainer";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import UIDatePicker from "@csm/components/DatePicker";
import { SubCategorySelect } from "@csm/components/SubCategorySelect";
import {
  Gender,
  GenderStatus,
  Status,
  mapStatus
} from "@csm/constants/AppEnums.ts";
import { CategoryAssign, Customer } from "@csm/constants/AppInterfaces";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { RankingClassifyType } from "@csm/types/Ranking";
import { Autocomplete, Box, Stack, TextField } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Controller, useFormContext } from "react-hook-form";
import { useIntl } from "react-intl";

interface CustomerInfoProps {
  isEdit: boolean;
  customers: Customer[];
  subCategories: CategoryAssign[];
  rankingList: RankingClassifyType[];
  onChanged?: (file: Blob) => void;
}

export const CustomerInfo = ({
  isEdit,
  customers,
  subCategories,
  rankingList,
  onChanged
}: CustomerInfoProps) => {
  const { messages } = useIntl();
  const { control, watch } = useFormContext();
  const password = watch("userInfo.password");
  const avatar = watch("avatar");
  const selectedCustomers = watch("customers") as Customer;
  const selectedSubCategories = watch("categories") as CategoryAssign[];

  return (
    <Stack spacing="50px" direction="row" sx={{ p: "20px" }}>
      <ImageUpload onChanged={onChanged} isCrop defaultSrc={avatar} />
      <Box flex={1}>
        <AppGridContainer>
          <Grid item xs={4}>
            <Controller
              name="userInfo.surname"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.add.lastName"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["superAdmin.user.add.lastName"] as string} `}
                  placeholder={
                    messages["superAdmin.user.add.lastName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.name"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.add.firstName"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["superAdmin.user.add.firstName"] as string} `}
                  placeholder={
                    messages["superAdmin.user.add.firstName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.user_name"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.add.userName"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["superAdmin.user.add.userName"] as string}`}
                  placeholder={
                    messages["superAdmin.user.add.userName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.telephone_number"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.add.phone"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  field={{ ...field, type: "number", inputMode: "numeric" }}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["superAdmin.user.add.phone"] as string}`}
                  placeholder={messages["superAdmin.user.add.phone"] as string}
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.password"
              control={control}
              rules={
                isEdit
                  ? undefined
                  : {
                      required: `${messages["superAdmin.user.add.password"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }
              }
              render={({ field, fieldState }) => (
                <UIInput
                  field={{ ...field, type: "password" }}
                  fieldState={fieldState}
                  isAsterisk={!isEdit}
                  label={`${messages["superAdmin.user.add.password"] as string}`}
                  placeholder={
                    messages["superAdmin.user.add.password"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.passwordConfirm"
              control={control}
              rules={
                isEdit
                  ? undefined
                  : {
                      required: `${messages["superAdmin.user.add.passwordConfirm"] as string} ${messages["superAdmin.user.add.required"] as string}`,
                      validate: (value) =>
                        value === password ||
                        `${messages["superAdmin.user.add.passwordConfirm"] as string} ${messages["superAdmin.user.add.isMatch"] as string} ${messages["superAdmin.user.add.password"] as string}`
                    }
              }
              render={({ field, fieldState }) => (
                <UIInput
                  field={{ ...field, type: "password" }}
                  fieldState={fieldState}
                  isAsterisk={!isEdit}
                  label={`${messages["superAdmin.user.add.passwordConfirm"] as string}`}
                  placeholder={
                    messages["superAdmin.user.add.passwordConfirm"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="moreInfo.email"
              control={control}
              rules={{
                pattern: {
                  value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                  message: `${messages["superAdmin.user.moreInfo.email"]} không hợp lệ`
                }
              }}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  label={`${messages["superAdmin.user.moreInfo.email"] as string} `}
                  placeholder={
                    messages["superAdmin.user.moreInfo.email"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="moreInfo.sex"
              control={control}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  fieldState={fieldState}
                  options={[
                    {
                      value: Gender.male,
                      label: messages["common.male"].toString()
                    },
                    {
                      value: Gender.female,
                      label: messages["common.female"].toString()
                    }
                  ]}
                  label={`${messages["superAdmin.user.moreInfo.gender"].toString()}`}
                  renderValue={(value) => GenderStatus[value as Gender]}
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="moreInfo.date_of_birth"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.moreInfo.birthday"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <Stack>
                  <Box display="flex">
                    <IntlMessages id="superAdmin.user.moreInfo.birthday" />
                    <span
                      style={{ color: "var(--text-color4)" }}
                    >{` (*)`}</span>
                  </Box>
                  <UIDatePicker field={field} value={field.value} />
                  {fieldState?.error && (
                    <Box
                      component={"span"}
                      style={{ color: "red", fontSize: "12px" }}
                    >
                      {fieldState?.error.message}
                    </Box>
                  )}
                </Stack>
              )}
            />
          </Grid>

          <Grid item xs={4}>
            <Controller
              name="moreInfo.website"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  label={`${messages["superAdmin.user.moreInfo.website"] as string} `}
                  placeholder={
                    messages["superAdmin.user.moreInfo.website"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item md={4}>
            <Controller
              name="userInfo.status"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.add.status"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  fieldState={fieldState}
                  isAsterisk={true}
                  options={[
                    {
                      value: Status.active,
                      label: messages["common.active"].toString()
                    },
                    {
                      value: Status.inactive,
                      label: messages["common.inactive"].toString()
                    }
                  ]}
                  label={`${messages["settings.bank.status"].toString()}`}
                  renderValue={(value) => mapStatus[value as Status]?.text}
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="userInfo.ranking"
              control={control}
              rules={{
                required: `${messages["superAdmin.user.ranking"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              render={({ field, fieldState }) => (
                <UISelect
                  {...field}
                  fieldState={fieldState}
                  options={rankingList.map((item) => {
                    return {
                      value: item.id,
                      label: item?.name || ""
                    };
                  })}
                  label={`${messages["superAdmin.user.ranking"] as string}`}
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Stack flexDirection="row" style={{ paddingBottom: "8px" }}>
              <IntlMessages id="superAdmin.user.addRole.categoryLevel" />
              <span style={{ color: "var(--text-color4)" }}> *</span>
            </Stack>
            <Controller
              name="categories"
              rules={{
                required: `${messages["superAdmin.user.addRole.categoryLevel"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <SubCategorySelect
                    options={subCategories}
                    value={selectedSubCategories}
                    onChanged={field.onChange}
                  />
                  {fieldState?.error && (
                    <Box
                      component={"span"}
                      style={{ color: "red", fontSize: "12px" }}
                    >
                      {fieldState?.error.message}
                    </Box>
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Stack flexDirection="row" style={{ paddingBottom: "8px" }}>
              <IntlMessages id="superAdmin.user.addRole.customer" />
              <span style={{ color: "var(--text-color4)" }}> *</span>
            </Stack>
            <Controller
              name="customers"
              rules={{
                required: `${messages["superAdmin.user.addRole.customer"] as string} ${messages["superAdmin.user.add.required"] as string}`
              }}
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Autocomplete
                    {...field}
                    options={customers}
                    disableCloseOnSelect
                    value={
                      selectedCustomers?.value === undefined
                        ? null
                        : selectedCustomers
                    }
                    isOptionEqualToValue={(option, value) =>
                      option?.value === value?.value
                    }
                    onChange={(event, newValue) => {
                      field.onChange(newValue);
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        variant="outlined"
                        placeholder={
                          messages[
                            "superAdmin.user.addRole.placeholder"
                          ] as string
                        }
                      />
                    )}
                  />
                  {fieldState?.error && (
                    <Box
                      component={"span"}
                      style={{ color: "red", fontSize: "12px" }}
                    >
                      {fieldState?.error.message}
                    </Box>
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={8}>
            <Controller
              name="moreInfo.note"
              control={control}
              render={({ field }) => (
                <Stack>
                  <IntlMessages id="superAdmin.user.moreInfo.note" />
                  <TextField
                    type="text"
                    multiline
                    {...field}
                    inputProps={{
                      "aria-label": "description",
                      style: { minHeight: "50px" }
                    }}
                    placeholder={
                      messages["superAdmin.user.moreInfo.note"] as string
                    }
                    sx={{
                      pt: "6px",
                      width: "100%"
                    }}
                  />
                </Stack>
              )}
            />
          </Grid>

          <Grid item md={8} sx={{ display: "flex", alignItems: "center" }}>
            <Controller
              name="userInfo.is_force_password_change"
              control={control}
              render={({ field }) => {
                const { ref, ...controlField } = field;
                return (
                  <Stack flexDirection="row">
                    <CSMSwitch
                      {...controlField}
                      checked={controlField.value}
                      sx={{ mr: "8px" }}
                      inputProps={{ "aria-label": "Switch " }}
                    />
                    <IntlMessages id="superAdmin.user.add.forceChangePassword" />
                  </Stack>
                );
              }}
            />
          </Grid>
        </AppGridContainer>
      </Box>
    </Stack>
  );
};
