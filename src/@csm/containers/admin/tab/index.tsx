import { Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useIntl } from "react-intl";
import { Fonts } from "@crema/constants/AppEnums.ts";
import userIcon from "/assets/images/user.svg";
import moreInfoIcon from "/assets/images/dashboardSquare.svg";
import roleAssignIcon from "/assets/images/puzzlePiece.svg";
import customerAssignIcon from "/assets/images/manageAccounts.svg";
import notifyIcon from "/assets/images/notification.svg";
import React, { useState } from "react";

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
    sx: {
      gap: "10px",
      p: "32px 20px",
      backgroundColor: "var(--bg-color5)",
      border: "1px solid var(--border-color)",
      borderBottom: "0",
      borderRadius: "12px 12px 0 0",
      color: "var(--text-color3)",
      fontSize: 12,
      fontWeight: Fonts.MEDIUM,
      "&.Mui-selected": {
        color: "var(--bg-color4)",
        backgroundColor: "var(--bg-color6)",
        borderBottom: "0",
      },
      ".MuiTabs-indicator": {
        display: "none",
      },
      img: {
        marginBottom: "0 !important",
      },
    },
  };
}

export const AdminTab = () => {
  const { messages } = useIntl();
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
        TabIndicatorProps={{
          sx: { display: "none" },
        }}
      >
        <Tab
          icon={<img src={userIcon} alt="user icon" />}
          iconPosition="start"
          label={messages["seniorAdmin.user.add.userInfo"] as string}
          {...a11yProps(0)}
        />
        <Tab
          iconPosition="start"
          icon={<img src={moreInfoIcon} alt="moreInfoIcon icon" />}
          label={messages["seniorAdmin.user.add.moreInfo"] as string}
          {...a11yProps(1)}
        />
        <Tab
          iconPosition="start"
          icon={<img src={roleAssignIcon} alt="roleAssignIcon icon" />}
          label={messages["seniorAdmin.user.add.roleAssign"] as string}
          {...a11yProps(2)}
        />
        <Tab
          iconPosition="start"
          icon={<img src={customerAssignIcon} alt="customerAssignIcon icon" />}
          label={
            messages["seniorAdmin.user.add.customerACategoryAssign"] as string
          }
          {...a11yProps(2)}
        />
        <Tab
          iconPosition="start"
          icon={<img src={notifyIcon} alt="notifyIcon icon" />}
          label={messages["seniorAdmin.user.add.notifySetting"] as string}
          {...a11yProps(2)}
        />
      </Tabs>
    </Box>
  );
};
