import { Box, Stack } from "@mui/material";
import React from "react";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import { Controller, useFormContext, useFieldArray } from "react-hook-form";

export const NotifyTab = () => {
  const { control } = useFormContext();
  const { fields } = useFieldArray({
    control,
    name: "notify"
  });

  return (
    <Box
      sx={{
        p: "32px 20px"
      }}
    >
      <Stack spacing="30px">
        {fields.map((notify, index) => (
          <Controller
            key={notify.id}
            name={`notify[${index}].isActive`}
            control={control}
            render={({ field }) => {
              const { ref, ...controlField } = field;
              return (
                <Stack
                  flexDirection="row"
                  onClick={() => {
                    controlField?.onChange(!controlField.value);
                  }}
                  sx={{
                    cursor: "pointer"
                  }}
                >
                  <CSMSwitch
                    {...controlField}
                    checked={controlField.value}
                    inputProps={{ "aria-label": "Switch " }}
                    sx={{ mr: "8px" }}
                  />
                  {notify["label"]}
                </Stack>
              );
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};
