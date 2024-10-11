import React, { useState } from "react";
import { useIntl } from "react-intl";
import Container from "@csm/components/Container";
import { Box } from "@mui/material";
import { AdminTab } from "@csm/containers/admin/tab";
import { UserInfo } from "@csm/containers/admin/userInfoTab";
import { MoreInfoTab } from "@csm/containers/admin/moreInfoTab";
import { RoleAssignTab } from "@csm/containers/admin/roleAssignTab";
import { CustomerCategoryAssignTab } from "@csm/containers/admin/CustomerCategoryAssignTab";
import { NotifyTab } from "@csm/containers/admin/NotifyTab";

const AddUser = () => {
  const { messages } = useIntl();
  const [value, setValue] = useState(0);

  return (
    <Container
      title={messages["seniorAdmin.user.add.userCreate"] as string}
      isButton
      titleStyle={{
        fontSize: 20,
        cursor: "pointer",
      }}
      cardStyle={{
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        borderTop: "1px solid var(--border-color)",
        height: "fit-content",
      }}
      position="relative"
      minWidth={1090}
      overflow="auto"
      tabChildren={
        <Box marginTop="36px">
          <AdminTab value={value} setValue={setValue} />
        </Box>
      }
    >
      {value === 0 && <UserInfo />}
      {value === 1 && <MoreInfoTab />}
      {value === 2 && <RoleAssignTab />}
      {value === 3 && <CustomerCategoryAssignTab />}
      {value === 4 && <NotifyTab />}
    </Container>
  );
};

export default AddUser;
