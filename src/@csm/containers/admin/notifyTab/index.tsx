import { Box, Stack } from "@mui/material";
import React from "react";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { Controller, useFormContext } from "react-hook-form";

export const NotifyTab = () => {
  const { control } = useFormContext();

  return (
    <Box
      sx={{
        p: "32px 20px",
      }}
    >
      <Stack spacing="30px">
        <Controller
          name="notify.receiveOrderNotify"
          control={control}
          render={({ field }) => {
            const { ref, ...controlField } = field;
            return (
              <Stack flexDirection="row">
                <CSMSwitch
                  {...controlField}
                  inputProps={{ "aria-label": "Switch " }}
                  sx={{ mr: "8px" }}
                />
                <IntlMessages id="superAdmin.user.addRole.receiveOrderNotify" />
              </Stack>
            );
          }}
        />
        <Controller
          name="notify.receiveCampaignNotify"
          control={control}
          render={({ field }) => {
            const { ref, ...controlField } = field;
            return (
              <Stack flexDirection="row">
                <CSMSwitch
                  {...controlField}
                  inputProps={{ "aria-label": "Switch " }}
                  sx={{ mr: "8px" }}
                />
                <IntlMessages id="superAdmin.user.addRole.receiveCampaignNotify" />
              </Stack>
            );
          }}
        />
        <Controller
          name="notify.receivePointNotify"
          control={control}
          render={({ field }) => {
            const { ref, ...controlField } = field;
            return (
              <Stack flexDirection="row">
                <CSMSwitch
                  {...controlField}
                  inputProps={{ "aria-label": "Switch " }}
                  sx={{ mr: "8px" }}
                />
                <IntlMessages id="superAdmin.user.addRole.receivePointNotify" />
              </Stack>
            );
          }}
        />
        <Controller
          name="notify.receiveRankingNotify"
          control={control}
          render={({ field }) => {
            const { ref, ...controlField } = field;
            return (
              <Stack flexDirection="row">
                <CSMSwitch
                  {...controlField}
                  inputProps={{ "aria-label": "Switch " }}
                  sx={{ mr: "8px" }}
                />
                <IntlMessages id="superAdmin.user.addRole.receiveRankingNotify" />
              </Stack>
            );
          }}
        />
      </Stack>
    </Box>
  );
};
