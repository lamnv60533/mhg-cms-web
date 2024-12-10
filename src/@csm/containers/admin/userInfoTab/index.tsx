import AppGridContainer from "@crema/components/AppGridContainer";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import { Status, mapStatus } from "@csm/constants/AppEnums.ts";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Controller, useFormContext } from "react-hook-form";
import { useIntl } from "react-intl";

export const UserInfo = ({
  isEdit,
  onChanged
}: {
  isEdit: boolean;
  onChanged?: (file: Blob) => void;
}) => {
  const { messages } = useIntl();
  const { control, watch } = useFormContext();
  const password = watch("userInfo.password");
  const avatar = watch("avatar");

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
