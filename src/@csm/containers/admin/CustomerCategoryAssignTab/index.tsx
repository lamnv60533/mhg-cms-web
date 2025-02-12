import { Box, Stack } from "@mui/material";
import React from "react";
import { Customer, CategoryAssign } from "@csm/constants/AppInterfaces.ts";
import { useIntl } from "react-intl";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { Controller, useFormContext } from "react-hook-form";
import IntlMessages from "@crema/helpers/IntlMessages";
import { SubCategorySelect } from "@csm/components/SubCategorySelect";

export const CustomerCategoryAssignTab = ({
  customers,
  subCategories
}: {
  customers: Customer[];
  subCategories: CategoryAssign[];
}) => {
  const { messages } = useIntl();
  const { control, watch } = useFormContext();
  const selectedCustomers = watch("customers") as Customer;
  const selectedSubCategories = watch("categories") as CategoryAssign[];

  return (
    <Box
      sx={{
        p: "32px 20px"
      }}
    >
      <AppGridContainer spacing="16px">
        <Grid item xs={4}>
          <Stack flexDirection="row" style={{ paddingBottom: "8px" }}>
            <IntlMessages id="superAdmin.user.addRole.categoryLevel" />
            <span style={{ color: "var(--text-color4)" }}> *</span>
          </Stack>
          <Controller
            name="categories"
            control={control}
            render={({ field }) => (
              <SubCategorySelect
                options={subCategories}
                value={selectedSubCategories || []}
                onChanged={field.onChange}
              />
            )}
          />
        </Grid>
        <Grid item xs={4}>
          <Stack flexDirection="row" style={{ paddingBottom: "8px" }}>
            <IntlMessages id="superAdmin.user.addRole.customer" />
            <span style={{ color: "var(--text-color4)" }}> *</span>
          </Stack>
          <Controller
            name="customers"
            control={control}
            render={({ field }) => (
              <Autocomplete
                {...field}
                options={customers}
                disableCloseOnSelect
                value={
                  selectedCustomers?.value === undefined
                    ? null
                    : selectedCustomers
                }
                isOptionEqualToValue={(option, value) =>
                  option?.value === value?.value
                }
                onChange={(event, newValue) => {
                  field.onChange(newValue);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    placeholder={
                      messages["superAdmin.user.addRole.placeholder"] as string
                    }
                  />
                )}
              />
            )}
          />
        </Grid>
      </AppGridContainer>
    </Box>
  );
};
