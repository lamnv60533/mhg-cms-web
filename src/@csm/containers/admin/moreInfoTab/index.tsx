import { Box, Stack } from "@mui/material";
import React from "react";
import Grid from "@mui/material/Grid";
import { Controller, useFormContext } from "react-hook-form";
import AppGridContainer from "@crema/components/AppGridContainer";
import { useIntl } from "react-intl";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import TextField from "@mui/material/TextField";
import UIInput from "@csm/form-components/UIInput";
import UIDatePicker from "../../../components/DatePicker";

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
            name="moreInfo.gender"
            control={control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["superAdmin.user.moreInfo.gender"] as string} `}
                placeholder={
                  messages["superAdmin.user.moreInfo.gender"] as string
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
                <IntlMessages id="superAdmin.user.moreInfo.birthday" />
                <UIDatePicker field={field} value={field.value} />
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
                    style: { minHeight: "50px" },
                  }}
                  placeholder={
                    messages["superAdmin.user.moreInfo.note"] as string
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
