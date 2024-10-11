import React from "react";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { FieldHookConfig, Form, useField } from "formik";
import AppTextField from "@crema/components/AppFormComponents/AppTextField.tsx";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import FormControlLabel from "@mui/material/FormControlLabel";
import { SelectProps } from "@mui/material/Select/Select";
import { useIntl } from "react-intl";

const InputLabel = ({ label }: { label: string }) => {
  return (
    <p>
      <IntlMessages id={label} />
      <span
        style={{
          color: "var(--text-color4)",
        }}
      >
        {" "}
        (*)
      </span>
    </p>
  );
};

const UserSwitch = ({ ...props }: SelectProps & FieldHookConfig<boolean>) => {
  const [field] = useField(props);

  return (
    <FormControlLabel
      control={
        <CSMSwitch
          {...field}
          checked={field.value}
          sx={{ mr: "8px" }}
          inputProps={{ "aria-label": "Switch " }}
        />
      }
      label={<InputLabel label="seniorAdmin.user.add.forceChangePassword" />}
    />
  );
};

const UserInfoFormDetail = () => {
  const { messages } = useIntl();
  return (
    <Form autoComplete="off">
      <AppGridContainer>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.lastName" />

          <AppTextField
            type="text"
            name="lastName"
            placeholder={messages["seniorAdmin.user.add.lastName"] as string}
            inputProps={{ "aria-label": "description" }}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.firstName" />

          <AppTextField
            type="text"
            name="firstName"
            placeholder={messages["seniorAdmin.user.add.firstName"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.userName" />
          <AppTextField
            type="text"
            name="userName"
            placeholder={messages["seniorAdmin.user.add.userName"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.phone" />
          <AppTextField
            type="text"
            name="phone"
            placeholder={messages["seniorAdmin.user.add.phone"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.password" />
          <AppTextField
            type="text"
            name="password"
            placeholder={messages["seniorAdmin.user.add.password"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <InputLabel label="seniorAdmin.user.add.passwordConfirm" />
          <AppTextField
            type="text"
            name="passwordConfirm"
            placeholder={
              messages["seniorAdmin.user.add.passwordConfirm"] as string
            }
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item md={4}>
          <InputLabel label="seniorAdmin.user.add.status" />
          <AppTextField
            type="text"
            name="status"
            placeholder={messages["seniorAdmin.user.add.status"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item md={8} sx={{ display: "flex" }}>
          <UserSwitch name="forceChangePassword" />
        </Grid>
      </AppGridContainer>
    </Form>
  );
};

export default UserInfoFormDetail;
