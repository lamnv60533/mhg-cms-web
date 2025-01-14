import {
  CheckBox,
  CheckBoxOutlineBlank,
  ExpandLess,
  ExpandMore
} from "@mui/icons-material";
import { Box, Checkbox, ListSubheader } from "@mui/material";
import { useState } from "react";

const GroupSelectCheckbox = ({
  group,
  groupOptions,
  value,
  onChange
}: {
  onChange: (group: string[]) => void;
  group: string;
  value: string[];
  groupOptions: string[];
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const isGroupSelected = (groupOptions: string[]) => {
    if (!groupOptions.length) return false;

    return groupOptions.every((option) => {
      return value.includes(option);
    });
  };

  const handleSelectAll = (isSelected: boolean, groupOptions: string[]) => {
    const newValues = isSelected
      ? Array.from(new Set([...value, ...groupOptions]))
      : Array.from(
          new Set(value.filter((item) => !groupOptions.includes(item)))
        );
    onChange(newValues);
  };

  return (
    <>
      <ListSubheader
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
              setIsCollapsed((prev) => !prev);
            }}
          />
        ) : (
          <ExpandLess
            style={{ marginRight: 8 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsCollapsed((prev) => !prev);
            }}
          />
        )}
        <Checkbox
          checked={isGroupSelected(groupOptions)}
          indeterminate={
            !isGroupSelected(groupOptions) &&
            groupOptions?.filter((option) =>
              value?.some((item) => item === option)
            )?.length > 0
          }
          onChange={(e) => {
            e.stopPropagation();
            handleSelectAll(e.target.checked, groupOptions);
          }}
          style={{ marginRight: 8 }}
        />
        {group}
      </ListSubheader>
      {!isCollapsed &&
        groupOptions.map((option) => (
          <Box
            key={`label${option}`}
            style={{ paddingLeft: "70px", cursor: "pointer" }}
          >
            <Checkbox
              icon={<CheckBoxOutlineBlank fontSize="small" />}
              checkedIcon={<CheckBox fontSize="small" />}
              style={{ marginRight: 8 }}
              value={option}
              checked={value.includes(option)}
              onChange={(e) => {
                e.stopPropagation();
                onChange(
                  e.target.checked
                    ? Array.from(new Set([...value, option]))
                    : Array.from(
                        new Set(value.filter((item) => item !== option))
                      )
                );
              }}
            />
            {option}
          </Box>
        ))}
    </>
  );
};

export default GroupSelectCheckbox;
