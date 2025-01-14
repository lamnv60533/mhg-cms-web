import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Box, Checkbox, ListSubheader } from "@mui/material";
import { useState } from "react";
import GroupSelectCheckbox from "./GroupSelected";

const LocationSelectedGroup = ({
  group,
  groupOptions,
  value,
  onChange
}: {
  onChange: (group: string[]) => void;
  group: string;
  value: string[];
  groupOptions: { [key: string]: string[] };
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const handleSelectAll = (
    isSelected: boolean,
    groupOptions: { [key: string]: string[] }
  ) => {
    const groupValues = Object.keys(groupOptions).reduce((acc, option) => {
      return [...acc, ...groupOptions[option]];
    }, []);
    const newValues = isSelected
      ? Array.from(new Set([...value, ...groupValues]))
      : Array.from(
          new Set(value.filter((item) => !groupValues.includes(item)))
        );
    onChange(newValues);
  };
  const isGroupSelected = (groupOptions: { [key: string]: string[] }) => {
    if (!Object.keys(groupOptions)) return false;

    return Object.keys(groupOptions).every((option) => {
      return groupOptions[option].every((item) => {
        return value.includes(item);
      });
    });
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
        onClick={(e) => {
          setIsCollapsed((prev) => !prev);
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
            Object.keys(groupOptions)?.filter((option) =>
              groupOptions[option].some((item) => {
                return value.includes(item);
              })
            )?.length > 0
          }
          onClick={(e) => {
            e.stopPropagation();
          }}
          onChange={(e) => {
            e.stopPropagation();
            handleSelectAll(e.target.checked, groupOptions);
          }}
          style={{ marginRight: 8 }}
        />
        {group}
      </ListSubheader>
      <Box marginLeft={4}>
        {!isCollapsed &&
          Object.keys(groupOptions).map((option) => (
            <GroupSelectCheckbox
              key={option}
              group={option}
              value={value}
              onChange={onChange}
              groupOptions={groupOptions[option]}
            />
          ))}
      </Box>
    </>
  );
};

export default LocationSelectedGroup;
