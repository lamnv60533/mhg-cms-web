import { Box, BoxProps, Typography } from "@mui/material";

export interface InfoItem {
  name: string;
  value: string | number;
}

const InfoContainer = ({
  title,
  items,
  ...props
}: {
  title: string;
  items: InfoItem[];
} & BoxProps) => {
  return (
    <Box px="20px" whiteSpace="break-spaces" {...props}>
      <Typography fontSize="20px" fontWeight="600">
        {title}
      </Typography>
      {items.map((item) => (
        <Box mt={"20px"} key={item.name} display="flex" py={1}>
          <Typography color="text.secondary" fontSize={16} minWidth={200}>
            {item.name}
          </Typography>
          <Typography fontSize={16} ml={"30px"}>
            {item.value}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default InfoContainer;
