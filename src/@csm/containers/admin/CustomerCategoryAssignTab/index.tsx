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
  ExpandMore,
} from "@mui/icons-material";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import IntlMessages from "@crema/helpers/IntlMessages";

const options2 = [
  {
    group: "Category001 - Đồ ăn nhanh",
    label: "SubCategory001- Bánh mì",
    value: "1-1",
  },
  {
    group: "Category001 - Đồ ăn nhanh",
    label: "SubCategory002 - Gà",
    value: "2-1",
  },
  {
    group: "Category002 - Đồ uống",
    label: "SubCategory003 - Cà phê",
    value: "1-2",
  },
  {
    group: "Category002 - Đồ uống",
    label: "SubCategory004 - Sinh tố",
    value: "2-2",
  },
];

export const CustomerCategoryAssignTab = ({
  customers,
}: {
  customers: Customer[];
}) => {
  const { messages } = useIntl();
  const { control, watch } = useFormContext();
  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [categorySelectedItems, setCategorySelectedItems] = useState<
    CategoryAssign[]
  >([]);
  const selectedCustomers = watch("customers") as Customer;

  const handleToggleGroup = (group) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  const isGroupSelected = (groupOptions: CategoryAssign[]) => {
    return groupOptions.every((option) =>
      categorySelectedItems.includes(option),
    );
  };

  const handleSelectAll = (
    groupOptions: CategoryAssign[],
    field: ControllerRenderProps<FieldValues, "categories">,
  ) => {
    let newSelectedItems: CategoryAssign[];
    const allSelected = isGroupSelected(groupOptions);

    if (allSelected) {
      newSelectedItems = categorySelectedItems.filter(
        (item) => !groupOptions.some((option) => option.value === item.value),
      );
    } else {
      newSelectedItems = [
        ...categorySelectedItems,
        ...groupOptions.filter(
          (option) =>
            !categorySelectedItems.some((item) => item.value === option.value),
        ),
      ];
    }
    setCategorySelectedItems(newSelectedItems);
    field.onChange(newSelectedItems);
  };

  return (
    <Box
      sx={{
        p: "32px 20px",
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
                options={options2}
                disableCloseOnSelect
                getOptionLabel={(option) => option.label}
                groupBy={(option) => option.group}
                value={categorySelectedItems}
                onChange={(event, newValue) => {
                  field.onChange(newValue);
                  setCategorySelectedItems(newValue);
                }}
                renderOption={(props, option, { selected }) => {
                  const { key, ...rest } = props;
                  return (
                    <li
                      {...rest}
                      key={`label${option.value}`}
                      style={{ paddingLeft: "60px", cursor: "pointer" }}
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
                  const groupOptions: CategoryAssign[] = options2.filter(
                    (option) => option.group === group,
                  );

                  return [
                    <ListSubheader
                      key={`header-${group}`}
                      onClick={() => handleToggleGroup(group)}
                      style={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "bold",
                      }}
                    >
                      {isCollapsed ? (
                        <ExpandMore style={{ marginRight: 8 }} />
                      ) : (
                        <ExpandLess style={{ marginRight: 8 }} />
                      )}
                      <Checkbox
                        checked={isGroupSelected(groupOptions)}
                        indeterminate={
                          groupOptions.some((option) =>
                            categorySelectedItems.includes(option),
                          ) && !isGroupSelected(groupOptions)
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectAll(groupOptions, field);
                        }}
                        style={{ marginRight: 8 }}
                      />
                      {group}
                    </ListSubheader>,
                    !isCollapsed && children,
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
