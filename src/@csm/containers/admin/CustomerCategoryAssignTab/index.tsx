import { Box, Checkbox, Chip, ListSubheader } from "@mui/material";
import React, { useState } from "react";
import { Category } from "@csm/constants/AppInterfaces.ts";
import { useIntl } from "react-intl";
import AppGridContainer from "@crema/components/AppGridContainer";
import Grid from "@mui/material/Grid";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import Autocomplete from "@mui/material/Autocomplete";
import {
  CheckBox,
  CheckBoxOutlineBlank,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import TextField from "@mui/material/TextField";

const options = [
  { label: "KH001 - Đơn vị nhường quyền 1", value: "1" },
  { label: "KH001 - Đơn vị nhường quyền 2", value: "2" },
];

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

  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [selectedItems, setSelectedItems] = useState<Category[]>([]);
  const handleToggleGroup = (group) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  const isGroupSelected = (groupOptions: Category[]) => {
    return groupOptions.every((option) => selectedItems.includes(option));
  };

  const handleSelectAll = (groupOptions) => {
    const allSelected = isGroupSelected(groupOptions);
    if (allSelected) {
      // Bỏ chọn tất cả trong nhóm
      const newSelectedItems = selectedItems.filter(
        (item) => !groupOptions.some((option) => option.value === item.value),
      );
      setSelectedItems(newSelectedItems);
    } else {
      // Chọn tất cả trong nhóm
      const newSelectedItems = [
        ...selectedItems,
        ...groupOptions.filter(
          (option) =>
            !selectedItems.some((item) => item.value === option.value),
        ),
      ];
      setSelectedItems(newSelectedItems);
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        p: "32px 20px",
      }}
    >
      <AppGridContainer spacing="16px">
        <Grid item xs={4}>
          <p style={{ paddingBottom: "8px" }}>
            <IntlMessages id="superAdmin.user.addRole.categoryLevel" />
            <span style={{ color: "var(--text-color4)" }}> *</span>
          </p>
          <Autocomplete
            multiple
            options={options2}
            disableCloseOnSelect
            value={selectedItems}
            onChange={(event, newValue) => setSelectedItems(newValue)}
            groupBy={(option) => option.group}
            getOptionLabel={(option) => option.label}
            renderOption={(props, option, { selected }) => (
              <li {...props} style={{ paddingLeft: "60px", cursor: "pointer" }}>
                <Checkbox style={{ marginRight: 8 }} checked={selected} />
                {option.label}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                placeholder="Select options"
              />
            )}
            renderTags={(selected, getTagProps) =>
              selected.map((option, index) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  {...getTagProps({ index })}
                />
              ))
            }
            renderGroup={(params) => {
              const { group, children } = params;
              const isCollapsed = collapsedGroups[group] || false;
              const groupOptions: Category[] = options2.filter(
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
                        selectedItems.includes(option),
                      ) && !isGroupSelected(groupOptions)
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectAll(groupOptions);
                    }}
                    style={{ marginRight: 8 }}
                  />
                  {group}
                </ListSubheader>,
                !isCollapsed && children,
              ];
            }}
          />
        </Grid>
        <Grid item xs={4}>
          <p style={{ paddingBottom: "8px" }}>
            <IntlMessages id="superAdmin.user.addRole.customer" />
            <span style={{ color: "var(--text-color4)" }}> *</span>
          </p>
          <Autocomplete
            multiple
            options={options}
            disableCloseOnSelect
            getOptionLabel={(option) => option.label}
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <Checkbox
                  icon={icon}
                  checkedIcon={checkedIcon}
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                {option.label}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                placeholder={
                  messages["superAdmin.user.addRole.placeholder"] as string
                }
              />
            )}
            renderTags={(selected, getTagProps) =>
              selected.map((option, index) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  {...getTagProps({ index })}
                />
              ))
            }
          />
        </Grid>
      </AppGridContainer>
    </Box>
  );
};
