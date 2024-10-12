import { Box, BoxProps, Button } from "@mui/material";
import { forwardRef } from "react";

const FormContainer = forwardRef<HTMLButtonElement, BoxProps>(
  ({ onSubmit, ...props }: BoxProps, ref) => {
    return (
      <Box
        component={"form"}
        noValidate
        autoComplete="off"
        onSubmit={onSubmit}
        flex={1}
        {...props}
      >
        {props.children}
        <Button
          sx={{
            display: "none",
          }}
          type="submit"
          ref={ref}
        />
      </Box>
    );
  }
);

export default FormContainer;
