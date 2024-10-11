import React from "react";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { FieldArray, FieldHookConfig, Form, useField } from "formik";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Box, Checkbox, Stack } from "@mui/material";
import { RoleAssign, RoleAssignForm } from "@csm/constants/AppInterfaces.ts";

const CheckBox = ({
  roleData,
  ...props
}: { roleData: RoleAssign } & FieldHookConfig<boolean>) => {
  const [field] = useField(props);

  return (
    <Box>
      <FormControlLabel
        control={<Checkbox {...field} checked={field.value} />}
        label={
          <Stack flexDirection="column">
            <p
              style={{
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              <IntlMessages id={`superAdmin.user.addRole.${roleData.role}`} />
            </p>
            <IntlMessages id={roleData.description} />
          </Stack>
        }
      />
    </Box>
  );
};

const RoleAssignFormDetail = ({
  roleValues,
}: {
  roleValues: RoleAssignForm;
}) => {
  return (
    <Form autoComplete="off" style={{ paddingTop: "40px" }}>
      <FieldArray
        name="roles"
        render={() => (
          <AppGridContainer spacing="16px">
            {roleValues.roles.map((role, index) => (
              <Grid key={`role${role.role}${index}`} item xs={3}>
                <CheckBox name={`roles[${index}].isAssigned`} roleData={role} />
              </Grid>
            ))}
          </AppGridContainer>
        )}
      />
    </Form>
  );
};

export default RoleAssignFormDetail;
