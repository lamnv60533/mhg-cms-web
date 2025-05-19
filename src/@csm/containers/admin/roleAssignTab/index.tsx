import AppGridContainer from "@crema/components/AppGridContainer";
import { Box, Checkbox } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import { useEffect, useState } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useIntl } from "react-intl";

export const RoleAssignTab = () => {
  const { control, ...methods } = useFormContext();
  const { fields } = useFieldArray({
    control,
    name: "roles"
  });
  const [isError, setIsError] = useState(false);
  const values = methods.getValues("roles");
  const { messages } = useIntl();
  useEffect(() => {
    if (methods.getFieldState("roles").isTouched) {
      const assignedRoles = values.filter((role: any) => role.isAssigned);
      if (assignedRoles.length > 0) {
        setIsError(false);
        methods.clearErrors("roles");
      } else {
        setIsError(true);
      }
      return;
    }

    setIsError(methods.formState.errors?.roles ? true : false);
  }, [values, methods.formState.errors?.roles]);

  return (
    <Box sx={{ p: "20px" }}>
      {isError ? (
        <p style={{ color: "red" }}>
          {messages["superAdmin.user.add.rolesRequired"] as string}
        </p>
      ) : null}
      <AppGridContainer spacing="10px">
        {fields.map((role, index) => (
          <Grid key={role.id} item xs={3}>
            <Controller
              name={`roles[${index}].isAssigned`}
              control={control}
              render={({ field }) => {
                return (
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...field}
                        onChange={(e) => {
                          if (e.target.checked) {
                            methods.clearErrors("roles");
                          }

                          field.onChange(e.target.checked);
                        }}
                        checked={field.value}
                      />
                    }
                    label={
                      <p>
                        <span
                          style={{
                            fontSize: 16,
                            fontWeight: 500,
                            display: "block"
                          }}
                        >
                          {role["role"]}
                        </span>
                        {role["description"]}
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
