import { Box, Checkbox } from "@mui/material";
import React from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useIntl } from "react-intl";

export const RoleAssignTab = () => {
  const { control } = useFormContext();
  const { messages } = useIntl();
  const { fields } = useFieldArray({
    control,
    name: "roles",
  });

  return (
    <Box sx={{ p: "32px 20px" }}>
      <AppGridContainer spacing="16px">
        {fields.map((role, index) => (
          <Grid key={role.id} item xs={3}>
            <Controller
              name={`roles[${index}].isAssigned`}
              control={control}
              render={({ field }) => {
                return (
                  <FormControlLabel
                    control={<Checkbox {...field} checked={field.value} />}
                    label={
                      <p>
                        <span
                          style={{
                            fontSize: 16,
                            fontWeight: 500,
                            display: "block",
                          }}
                        >
                          {
                            messages[
                              `superAdmin.user.addRole.${role["role"]}`
                            ] as string
                          }
                        </span>
                        {messages[role["description"]] as string}
                      </p>
                    }
                  />
                );
              }}
            />
          </Grid>
        ))}
      </AppGridContainer>
    </Box>
  );
};
