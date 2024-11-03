import { Box, Checkbox, ListSubheader, Stack } from "@mui/material";
import React, { useState } from "react";
import { Customer, CategoryAssign } from "@csm/constants/AppInterfaces.ts";
import { useIntl } from "react-intl";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import {
  CheckBox,
  CheckBoxOutlineBlank,
  ExpandLess,
  ExpandMore
} from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  useFormContext
} from "react-hook-form";
import IntlMessages from "@crema/helpers/IntlMessages";

export const CustomerCategoryAssignTab = ({
  customers,
  subCategories
}: {
  customers: Customer[];
  subCategories: CategoryAssign[];
}) => {
  const { messages } = useIntl();
  const { control, watch, setValue } = useFormContext();
  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const selectedCustomers = watch("customers") as Customer;
  const selectedSubCategories = watch("categories") as CategoryAssign[];

  const handleToggleGroup = (group) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group]
    }));
  };

  const isGroupSelected = (groupOptions: CategoryAssign[]) => {
    return groupOptions.every((option) =>
      selectedSubCategories.some((item) => item.value === option.value)
    );
  };

  const handleSelectAll = (
    groupOptions: CategoryAssign[],
    field: ControllerRenderProps<FieldValues, "categories">
  ) => {
    let newSelectedItems: CategoryAssign[];
    const allSelected = isGroupSelected(groupOptions);

    if (allSelected) {
      newSelectedItems = selectedSubCategories.filter(
        (item) => !groupOptions.some((option) => option.value === item.value)
      );
    } else {
      newSelectedItems = [
        ...selectedSubCategories,
        ...groupOptions.filter(
          (option) =>
            !selectedSubCategories.some((item) => item.value === option.value)
        )
      ];
    }
    setValue("categories", newSelectedItems);
    field.onChange(newSelectedItems);
  };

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
              <Autocomplete
                {...field}
                multiple
                options={subCategories}
                disableCloseOnSelect
                getOptionLabel={(option) => option.label}
                groupBy={(option) => option.group}
                isOptionEqualToValue={(option, value) =>
                  option?.value === value?.value
                }
                value={selectedSubCategories}
                onChange={(_, newValue) => {
                  field.onChange(newValue);
                }}
                ListboxProps={{
                  style: {
                    maxHeight: 200,
                    overflow: "auto",
                    padding: "0"
                  }
                }}
                renderOption={(props, option, { selected }) => {
                  const { key, ...rest } = props;
                  return (
                    <li
                      {...rest}
                      key={`label${option.value}`}
                      style={{ paddingLeft: "70px", cursor: "pointer" }}
                    >
                      <Checkbox
                        icon={icon}
                        checkedIcon={checkedIcon}
                        style={{ marginRight: 8 }}
                        value={option.value}
                        checked={selected}
                      />
                      {option.label}
                    </li>
                  );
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
                renderGroup={(params) => {
                  const { group, children } = params;
                  const isCollapsed = collapsedGroups[group] || false;
                  const groupOptions: CategoryAssign[] = subCategories.filter(
                    (option) => option.group === group
                  );

                  return [
                    <ListSubheader
                      key={`header-${group}`}
                      onClick={() => {
                        handleToggleGroup(group);
                      }}
                      style={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "bold"
                      }}
                    >
                      {isCollapsed ? (
                        <ExpandMore
                          style={{ marginRight: 8 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleGroup(group);
                          }}
                        />
                      ) : (
                        <ExpandLess
                          style={{ marginRight: 8 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleGroup(group);
                          }}
                        />
                      )}
                      <Checkbox
                        checked={isGroupSelected(groupOptions)}
                        indeterminate={
                          !isGroupSelected(groupOptions) &&
                          groupOptions.filter((option) =>
                            selectedSubCategories.some(
                              (item) => item.value === option.value
                            )
                          )?.length > 0
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectAll(groupOptions, field);
                        }}
                        style={{ marginRight: 8 }}
                      />
                      {group}
                    </ListSubheader>,
                    !isCollapsed && children
                  ];
                }}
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
