import { Box, Stack } from "@mui/material";
import React from "react";
import Grid from "@mui/material/Grid";
import { Controller, useFormContext } from "react-hook-form";
import UIInput from "../../../../modules/settingPages/components/UIInput";
import AppGridContainer from "@crema/components/AppGridContainer";
import { useIntl } from "react-intl";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import TextField from "@mui/material/TextField";

export const MoreInfoTab = () => {
  const { control } = useFormContext();
  const { messages } = useIntl();

  return (
    <Box sx={{ p: "32px 20px" }}>
      <AppGridContainer>
        <Grid item xs={3}>
          <Controller
            name="moreInfo.email"
            control={control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["seniorAdmin.user.moreInfo.email"] as string} `}
                placeholder={
                  messages["seniorAdmin.user.moreInfo.email"] as string
                }
              />
            )}
          />
        </Grid>
        <Grid item xs={3}>
          <Controller
            name="moreInfo.gender"
            control={control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["seniorAdmin.user.moreInfo.gender"] as string} `}
                placeholder={
                  messages["seniorAdmin.user.moreInfo.gender"] as string
                }
              />
            )}
          />
        </Grid>
        <Grid item xs={3}>
          <Controller
            name="moreInfo.birthday"
            control={control}
            render={({ field }) => (
              <Stack>
                <IntlMessages id="seniorAdmin.user.moreInfo.birthday" />

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    {...field}
                    sx={{
                      pt: "6px",
                      width: "100%",
                      "& div": {
                        height: "40px",
                        "& fieldset": {
                          borderColor: "rgb(229, 231, 232)",
                          borderRadius: "4px",
                        },
                      },
                    }}
                    format="DD/MM/YYYY"
                    value={field.value}
                    label=""
                  />
                </LocalizationProvider>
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
                label={`${messages["seniorAdmin.user.moreInfo.website"] as string} `}
                placeholder={
                  messages["seniorAdmin.user.moreInfo.website"] as string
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
                <IntlMessages id="seniorAdmin.user.moreInfo.note" />
                <TextField
                  type="text"
                  multiline
                  {...field}
                  inputProps={{
                    "aria-label": "description",
                    style: { minHeight: "50px" },
                  }}
                  placeholder={
                    messages["seniorAdmin.user.moreInfo.note"] as string
                  }
                  sx={{
                    pt: "6px",
                    width: "100%",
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
