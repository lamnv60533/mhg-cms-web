import React, { useState } from "react";
import { Box } from "@mui/material";
import { MoreInfoTab } from "@csm/containers/admin/moreInfoTab";
import { RoleAssignTab } from "@csm/containers/admin/roleAssignTab";
import { CustomerCategoryAssignTab } from "@csm/containers/admin/CustomerCategoryAssignTab";
import { NotifyTab } from "@csm/containers/admin/notifyTab";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { AdminTab } from "@csm/containers/admin/tab";
import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { RoleAssign } from "@csm/constants/AppInterfaces.ts";
import { UserInfo } from "@csm/containers/admin/userInfoTab";

const dataList: RoleAssign[] = [
  {
    role: "director",
    description: "superAdmin.user.addRole.directorDescription",
    isAssigned: false,
  },
  {
    role: "manager",
    description: "superAdmin.user.addRole.managerDescription",
    isAssigned: false,
  },
  {
    role: "assistantManager",
    description: "superAdmin.user.addRole.assistantManagerDescription",
    isAssigned: false,
  },
  {
    role: "teamLeader",
    description: "superAdmin.user.addRole.teamLeaderDescription",
    isAssigned: false,
  },
  {
    role: "supervisor",
    description: "superAdmin.user.addRole.supervisorDescription",
    isAssigned: false,
  },
  {
    role: "salesRepresentive",
    description: "superAdmin.user.addRole.salesRepresentiveDescription",
    isAssigned: false,
  },
  {
    role: "other",
    description: "superAdmin.user.addRole.otherDescription",
    isAssigned: false,
  },
];

const AddUser = () => {
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      roles: dataList,
      customers: [],
      categories: [],
      useInfo: {
        lastName: "",
        firstName: "",
        userName: "",
        phone: "",
        password: "",
        passwordConfirm: "",
        status: "",
        forceChangePassword: true,
      },
      moreInfo: {
        email: "",
        gender: "",
        birthday: null,
        website: "",
        note: "",
      },
      notify: {
        receiveOrderNotify: false,
        receiveCampaignNotify: false,
        receivePointNotify: false,
        receiveRankingNotify: false,
      },
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          component="h2"
          sx={{
            color: "var(--text-color5)",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD,
          }}
        >
          <IntlMessages
            id="seniorAdmin.user.add.userCreate"
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            <IntlMessages id="common.cancel" />
          </ButtonRound>
          <ButtonRound
            onClick={methods.handleSubmit(onSubmit)}
            customVariant="primary"
          >
            <IntlMessages id="common.save" />
          </ButtonRound>
        </Box>
      </Box>
      <Box marginTop="36px" minWidth={1070}>
        <AdminTab value={value} setValue={setValue} />
        <Box
          borderTop="1px solid var(--border-color)"
          bgcolor="var(--bg-color5)"
        >
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              {value === 0 && <UserInfo />}
              {value === 1 && <MoreInfoTab />}
              {value === 2 && <RoleAssignTab />}
              {value === 3 && <CustomerCategoryAssignTab />}
              {value === 4 && <NotifyTab />}
            </form>
          </FormProvider>
        </Box>
      </Box>
    </>
  );
};

export default AddUser;
