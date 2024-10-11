import { Box, Stack } from "@mui/material";
import React from "react";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";

export const NotifyTab = () => {
  return (
    <Box
      sx={{
        position: "relative",
        p: "32px 20px",
      }}
    >
      <Stack spacing="30px">
        <Box>
          <CSMSwitch
            inputProps={{ "aria-label": "Switch " }}
            sx={{ mr: "8px" }}
          />
          <IntlMessages id="superAdmin.user.addRole.receiveOrderNotify" />
        </Box>
        <Box>
          <CSMSwitch
            inputProps={{ "aria-label": "Switch " }}
            sx={{ mr: "8px" }}
          />
          <IntlMessages id="superAdmin.user.addRole.receiveCampaignNotify" />
        </Box>
        <Box>
          <CSMSwitch
            inputProps={{ "aria-label": "Switch " }}
            sx={{ mr: "8px" }}
          />
          <IntlMessages id="superAdmin.user.addRole.receivePointNotify" />
        </Box>
        <Box>
          <CSMSwitch
            inputProps={{ "aria-label": "Switch " }}
            sx={{ mr: "8px" }}
          />
          <IntlMessages id="superAdmin.user.addRole.receiveRankingNotify" />
        </Box>
      </Stack>
    </Box>
  );
};
