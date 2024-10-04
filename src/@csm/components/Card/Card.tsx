import { Box, BoxProps } from "@mui/material";

const Card = (props: BoxProps) => {
  return (
    <Box display="flex" flexDirection="column" borderRadius={"16px"} {...props}>
      {props.children}
    </Box>
  );
};

export default Card;
