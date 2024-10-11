import React from "react";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { Field, FieldHookConfig, Form, useField } from "formik";
import AppTextField from "@crema/components/AppFormComponents/AppTextField.tsx";
import { useIntl } from "react-intl";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Dayjs } from "dayjs";

const BirthdayField = ({ ...props }: FieldHookConfig<Dayjs>) => {
  const [field, _, form] = useField(props);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        {...field}
        sx={{
          pt: "6px",
          width: "100%",
        }}
        format="DD/MM/YYYY"
        value={field.value}
        onChange={(event) => {
          form.setValue(event);
        }}
        label=""
      />
    </LocalizationProvider>
  );
};

const MoreInfoFormDetail = () => {
  const { messages } = useIntl();
  return (
    <Form autoComplete="off" style={{ padding: "32px 20px 62px" }}>
      <AppGridContainer spacing="16px">
        <Grid item xs={3}>
          <IntlMessages id="seniorAdmin.user.moreInfo.email" />

          <AppTextField
            type="text"
            name="lastName"
            placeholder={messages["seniorAdmin.user.moreInfo.email"] as string}
            inputProps={{ "aria-label": "description" }}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={3}>
          <IntlMessages id="seniorAdmin.user.moreInfo.gender" />

          <AppTextField
            type="text"
            name="firstName"
            placeholder={messages["seniorAdmin.user.moreInfo.gender"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={3}>
          <IntlMessages id="seniorAdmin.user.moreInfo.birthday" />
          <Field name="birthday" as={BirthdayField} />
        </Grid>
        <Grid item xs={3}>
          <IntlMessages id="seniorAdmin.user.moreInfo.website" />

          <AppTextField
            type="text"
            name="phone"
            placeholder={
              messages["seniorAdmin.user.moreInfo.website"] as string
            }
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
        <Grid item xs={6}>
          <IntlMessages id="seniorAdmin.user.moreInfo.note" />

          <AppTextField
            type="text"
            multiline
            name="password"
            inputProps={{
              "aria-label": "description",
              style: { minHeight: "50px" },
            }}
            placeholder={messages["seniorAdmin.user.moreInfo.note"] as string}
            sx={{
              pt: "6px",
              width: "100%",
            }}
          />
        </Grid>
      </AppGridContainer>
    </Form>
  );
};

export default MoreInfoFormDetail;
