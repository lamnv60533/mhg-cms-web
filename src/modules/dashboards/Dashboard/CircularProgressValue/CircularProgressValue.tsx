import AppCircularProgress from "@crema/components/AppCircularProgress";
import { Box, Typography } from "@mui/material";
import { BsDatabase } from "react-icons/bs";

const CircularProgressValue = ({
  value,
  valuePercent,
  color,
  label,
}: {
  label: string;
  value: number;
  valuePercent: number;
  color: string;
}) => {
  return (
    <Box display="flex">
      <AppCircularProgress
        minWidth={85}
        maxWidth={85}
        pathColor="#E9ECF1"
        activeColor={color}
        thickness={4}
        hidePercentage
        centerNode={
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width={40}
            height={40}
            bgcolor="#E9ECF1"
            borderRadius="50%"
          >
            <BsDatabase color={color} />
          </Box>
        }
        value={valuePercent}
      />
      <Box
        display="flex"
        flexDirection="column"
        ml={4}
        color="text.secondary"
        component="span"
      >
        <Typography fontSize={24} fontWeight={600}>
          {value}
        </Typography>
        <Typography fontSize={16}>{label}</Typography>
      </Box>
    </Box>
  );
};

export default CircularProgressValue;
