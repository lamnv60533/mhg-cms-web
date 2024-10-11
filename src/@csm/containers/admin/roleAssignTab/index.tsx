import { Formik } from "formik";
import { formRef } from "@csm/components/Container";
import { Box } from "@mui/material";
import React from "react";
import { RoleAssign, RoleAssignForm } from "@csm/constants/AppInterfaces.ts";
import SearchBar from "@csm/components/SearchBar";
import { useIntl } from "react-intl";
import RoleAssignFormDetail from "@csm/containers/admin/roleAssignTab/RoleAssignFormDetail.tsx";

export const RoleAssignTab = () => {
  const { messages } = useIntl();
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

  return (
    <Box
      sx={{
        position: "relative",
      }}
    >
      <Formik
        innerRef={formRef}
        validateOnChange={false}
        validateOnBlur={false}
        initialValues={{ roles: dataList }}
        onSubmit={(data: RoleAssignForm, { setSubmitting }) => {
          setSubmitting(true);
          console.log("data: ", data);
          setSubmitting(false);
        }}
      >
        {({ values }) => (
          <Box sx={{ p: "32px 20px" }}>
            <SearchBar
              overlap={false}
              // onChange={handleSearch}
              placeholder={messages["common.searchHere"] as string}
            />
            <RoleAssignFormDetail roleValues={values as RoleAssignForm} />
          </Box>
        )}
      </Formik>
    </Box>
  );
};
