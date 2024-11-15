import React from "react";
import { Checkbox, ListSubheader } from "@mui/material";
import TextField from "@mui/material/TextField";
import { CategoryAssign } from "@csm/constants/AppInterfaces.ts";
import {
  ExpandMore,
  ExpandLess,
  CheckBoxOutlineBlank,
  CheckBox
} from "@mui/icons-material";
import Autocomplete from "@mui/material/Autocomplete";
import { useIntl } from "react-intl";
import { useSignal } from "@preact/signals-react";

type Props = {
  options: CategoryAssign[];
  value: CategoryAssign[];
  onChanged?: (value: CategoryAssign[]) => void;
};

export const SubCategorySelect = ({ options, value, onChanged }: Props) => {
  const { messages } = useIntl();

  const collapsedGroups = useSignal({});

  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;

  const handleToggleGroup = (group) => {
    collapsedGroups.value = {
      ...collapsedGroups.value,
      [group]: !collapsedGroups.value[group]
    };
  };

  const isGroupSelected = (groupOptions: CategoryAssign[]) => {
    return groupOptions.every((option) =>
      value.some((item) => item.value === option.value)
    );
  };

  const handleSelectAll = (groupOptions: CategoryAssign[]) => {
    let newSelectedItems: CategoryAssign[];
    const allSelected = isGroupSelected(groupOptions);

    if (allSelected) {
      newSelectedItems = value.filter(
        (item) => !groupOptions.some((option) => option.value === item.value)
      );
    } else {
      newSelectedItems = [
        ...value,
        ...groupOptions.filter(
          (option) => !value.some((item) => item.value === option.value)
        )
      ];
    }
    onChanged?.(newSelectedItems);
  };

  return (
    <Autocomplete
      multiple
      options={options}
      disableCloseOnSelect
      getOptionLabel={(option) => option.label}
      groupBy={(option) => option.group}
      isOptionEqualToValue={(option, value) => option?.value === value?.value}
      value={value}
      onChange={(_, newValue) => {
        onChanged?.(newValue);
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
        const isCollapsed = collapsedGroups.value[group] || false;
        const groupOptions: CategoryAssign[] = options?.filter(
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
                groupOptions?.filter((option) =>
                  value?.some((item) => item.value === option.value)
                )?.length > 0
              }
              onClick={(e) => {
                e.stopPropagation();
                handleSelectAll(groupOptions);
              }}
              style={{ marginRight: 8 }}
            />
            {group}
          </ListSubheader>,
          !isCollapsed && children
        ];
      }}
    />
  );
};
