import AppGridContainer from "@crema/components/AppGridContainer";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { Customer } from "@csm/constants/AppInterfaces.ts";
import {
  CheckBox,
  CheckBoxOutlineBlank,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import { Box, Checkbox, ListSubheader, Stack } from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import { useIntl } from "react-intl";

const options = [
  { label: "KH001 - Đơn vị nhường quyền 1", value: "1" },
  { label: "KH001 - Đơn vị nhường quyền 2", value: "2" },
];
interface Category {
  group: string;
  label: string;
  value: string;
}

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

export const CustomerCategoryAssignTab = () => {
  const { messages } = useIntl();
  const { control } = useFormContext();
  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [categorySelectedItems, setCategorySelectedItems] = useState<
    Category[]
  >([]);
  const [customerSelectedItems, setCustomerSelectedItems] = useState<
    Customer[]
  >([]);
  const handleToggleGroup = (group) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  const isGroupSelected = (groupOptions: Category[]) => {
    return groupOptions.every((option) =>
      categorySelectedItems.includes(option)
    );
  };

  const handleSelectAll = (
    groupOptions: Category[],
    field: ControllerRenderProps<FieldValues, "categories">
  ) => {
    let newSelectedItems: Category[];
    const allSelected = isGroupSelected(groupOptions);

    if (allSelected) {
      newSelectedItems = categorySelectedItems.filter(
        (item) => !groupOptions.some((option) => option.value === item.value)
      );
    } else {
      newSelectedItems = [
        ...categorySelectedItems,
        ...groupOptions.filter(
          (option) =>
            !categorySelectedItems.some((item) => item.value === option.value)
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
                  const groupOptions: Category[] = options2.filter(
                    (option) => option.group === group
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
                            categorySelectedItems.includes(option)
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
                multiple
                options={options}
                disableCloseOnSelect
                value={customerSelectedItems}
                getOptionLabel={(option) => option.label}
                onChange={(event, newValue) => {
                  field.onChange(newValue);
                  setCustomerSelectedItems(newValue);
                }}
                renderOption={(props, option, { selected }) => {
                  const { key, ...rest } = props;

                  return (
                    <li key={`label${option.value}`} {...rest}>
                      <Checkbox
                        icon={icon}
                        checkedIcon={checkedIcon}
                        style={{ marginRight: 8 }}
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
              />
            )}
          />
        </Grid>
      </AppGridContainer>
    </Box>
  );
};
