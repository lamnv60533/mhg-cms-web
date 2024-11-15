import React from "react";
import { Checkbox } from "@mui/material";
import TextField from "@mui/material/TextField";
import { Customer } from "@csm/constants/AppInterfaces.ts";
import { CheckBoxOutlineBlank, CheckBox } from "@mui/icons-material";
import Autocomplete from "@mui/material/Autocomplete";
import { useIntl } from "react-intl";

type Props = {
  options: Customer[];
  value: Customer[];
  onChanged?: (value: Customer[]) => void;
};

export const MultiSelect = ({ options, value, onChanged }: Props) => {
  const { messages } = useIntl();

  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;

  return (
    <Autocomplete
      multiple
      options={options}
      disableCloseOnSelect
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, value) =>
        String(option?.value) === String(value?.value)
      }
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
            style={{ cursor: "pointer" }}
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
    />
  );
};
