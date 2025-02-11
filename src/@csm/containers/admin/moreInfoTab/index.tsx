import AppGridContainer from "@crema/components/AppGridContainer";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { Gender, GenderStatus } from "@csm/constants/AppEnums.ts";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { Controller, useFormContext } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "../../../components/DatePicker";

export const MoreInfoTab = () => {
  const { control } = useFormContext();
  const { messages } = useIntl();

  return (
    <Box sx={{ p: "20px" }}>
      <AppGridContainer>
        <Grid item xs={3}>
          <Controller
            name="moreInfo.email"
            control={control}
            rules={{
              required: `${messages["superAdmin.user.moreInfo.email"].toString()} ${messages["superAdmin.user.add.required"].toString()}`,
              pattern: {
                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                message: `${messages["superAdmin.user.moreInfo.email"]} không hợp lệ`
              }
            }}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                isAsterisk
                label={`${messages["superAdmin.user.moreInfo.email"] as string} `}
                placeholder={
                  messages["superAdmin.user.moreInfo.email"] as string
                }
              />
            )}
          />
        </Grid>
        <Grid item xs={3}>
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
        <Grid item xs={3}>
          <Controller
            name="moreInfo.date_of_birth"
            rules={{
              required: `${messages["superAdmin.user.moreInfo.birthday"].toString()} ${messages["superAdmin.user.add.required"].toString()}`
            }}
            control={control}
            render={({ field, fieldState }) => (
              <Stack>
                <Box display="flex">
                  <IntlMessages id="superAdmin.user.moreInfo.birthday" />
                  <span style={{ color: "var(--text-color4)" }}>{` (*)`}</span>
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
        <Grid item xs={3}>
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
        <Grid item xs={6}>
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
      </AppGridContainer>
    </Box>
  );
};
