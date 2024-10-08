import React from "react";
import { useIntl } from "react-intl";
import Container from "@csm/components/Container";

const AddUser = () => {
  const { messages } = useIntl();

  return (
    <Container
      title={messages["seniorAdmin.user.add.userCreate"] as string}
      isButton
      titleStyle={{
        fontSize: 20,
        cursor: "pointer",
      }}
      sxStyle={{
        minWidth: 1070,
      }}
    >
      asdas
    </Container>
  );
};

export default AddUser;
