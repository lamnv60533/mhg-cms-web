import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import { Box, Stack } from "@mui/material";
import React from "react";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import { Controller, useFormContext } from "react-hook-form";
import UIInput from "../../../../modules/settingPages/components/UIInput";
import { useIntl } from "react-intl";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";

export const UserInfo = () => {
  const { messages } = useIntl();
  const { control } = useFormContext();

  return (
    <Stack spacing="50px" direction="row" sx={{ p: "32px 20px" }}>
      <ImageUpload />
      <Box flex={1}>
        <AppGridContainer>
          <Grid item xs={4}>
            <Controller
              name="useInfo.lastName"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string} `}
                  placeholder={
                    messages["seniorAdmin.user.add.lastName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="useInfo.firstName"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string} `}
                  placeholder={
                    messages["seniorAdmin.user.add.firstName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="useInfo.userName"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string}`}
                  placeholder={
                    messages["seniorAdmin.user.add.userName"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="useInfo.phone"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string}`}
                  placeholder={messages["seniorAdmin.user.add.phone"] as string}
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="useInfo.password"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string}`}
                  placeholder={
                    messages["seniorAdmin.user.add.password"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item xs={4}>
            <Controller
              name="useInfo.passwordConfirm"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string}`}
                  placeholder={
                    messages["seniorAdmin.user.add.passwordConfirm"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item md={4}>
            <Controller
              name="useInfo.status"
              control={control}
              render={({ field, fieldState }) => (
                <UIInput
                  field={field}
                  fieldState={fieldState}
                  isAsterisk
                  label={`${messages["settings.bank.accountNumber"] as string}`}
                  placeholder={
                    messages["seniorAdmin.user.add.status"] as string
                  }
                />
              )}
            />
          </Grid>
          <Grid item md={8} sx={{ display: "flex", alignItems: "center" }}>
            <Controller
              name="useInfo.forceChangePassword"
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
                    <IntlMessages id="seniorAdmin.user.add.forceChangePassword" />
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
