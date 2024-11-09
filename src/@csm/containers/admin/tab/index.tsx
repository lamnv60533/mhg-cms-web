import { Box } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useIntl } from "react-intl";
import { Fonts } from "@crema/constants/AppEnums.ts";
import userIcon from "/assets/images/user.svg";
import userIconSelect from "/assets/images/user-select.svg";
import moreInfoIcon from "/assets/images/dashboardSquare.svg";
import moreInfoIconSelect from "/assets/images/dashboardSquare-select.svg";
import roleAssignIcon from "/assets/images/puzzlePiece.svg";
import roleAssignIconSelect from "/assets/images/puzzlePiece-select.svg";
import customerAssignIcon from "/assets/images/manageAccounts.svg";
import customerAssignIconSelect from "/assets/images/manageAccounts-select.svg";
import notifyIcon from "/assets/images/notification.svg";
import notifyIconSelect from "/assets/images/notification-select.svg";
import React, { useCallback } from "react";

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
    sx: {
      gap: "10px",
      p: "15px",
      minHeight: "60px",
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
        borderBottom: "0"
      },
      ".MuiTabs-indicator": {
        display: "none"
      },
      img: {
        marginBottom: "0 !important"
      }
    }
  };
}

type AdminTabProps = {
  value: number;
  setValue: (value: number) => void;
};

export const AdminTab = ({ value, setValue }: AdminTabProps) => {
  const { messages } = useIntl();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const getImageSrc = useCallback(
    (index: number, src: string, selectSrc: string) => {
      return index === value ? selectSrc : src;
    },
    [value]
  );

  return (
    <Box>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
        TabIndicatorProps={{
          sx: { display: "none" }
        }}
      >
        <Tab
          icon={
            <img
              src={getImageSrc(0, userIcon, userIconSelect)}
              alt="user icon"
            />
          }
          iconPosition="start"
          label={messages["superAdmin.user.add.userInfo"] as string}
          {...a11yProps(0)}
        />
        <Tab
          iconPosition="start"
          icon={
            <img
              src={getImageSrc(1, moreInfoIcon, moreInfoIconSelect)}
              alt="moreInfoIcon icon"
            />
          }
          label={messages["superAdmin.user.add.moreInfo"] as string}
          {...a11yProps(1)}
        />
        <Tab
          iconPosition="start"
          icon={
            <img
              src={getImageSrc(2, roleAssignIcon, roleAssignIconSelect)}
              alt="roleAssignIcon icon"
            />
          }
          label={messages["superAdmin.user.add.roleAssign"] as string}
          {...a11yProps(2)}
        />
        <Tab
          iconPosition="start"
          icon={
            <img
              src={getImageSrc(3, customerAssignIcon, customerAssignIconSelect)}
              alt="customerAssignIcon icon"
            />
          }
          label={
            messages["superAdmin.user.add.customerACategoryAssign"] as string
          }
          {...a11yProps(2)}
        />
        <Tab
          iconPosition="start"
          icon={
            <img
              src={getImageSrc(4, notifyIcon, notifyIconSelect)}
              alt="notifyIcon icon"
            />
          }
          label={messages["superAdmin.user.add.notifySetting"] as string}
          {...a11yProps(2)}
        />
      </Tabs>
    </Box>
  );
};
