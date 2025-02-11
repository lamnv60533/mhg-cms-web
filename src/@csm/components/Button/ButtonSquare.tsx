import defaultConfig, { textLight } from "@crema/constants/defaultConfig";
import { Button, ButtonProps, Typography } from "@mui/material";
import { IoDocumentTextOutline } from "react-icons/io5";

const ButtonSquare = ({
  children,
  icon = <IoDocumentTextOutline color={textLight.primary} />,
  onClick,
  ...props
}: { icon?: JSX.Element } & ButtonProps) => {
  return (
    <Button
      color="inherit"
      {...props}
      sx={{
        height: 40,
        padding: "8px 28px",
        border: defaultConfig.border,
        "& .MuiSvgIcon-root": {
          fontSize: 26
        },
        color: "grey.500",
        ...props.sx
      }}
      startIcon={icon}
      onClick={onClick}
    >
      {typeof children === "string" ? (
        <Typography
          sx={{
            color: (theme) => theme.palette.text.primary
          }}
        >
          {children}
        </Typography>
      ) : (
        children
      )}
    </Button>
  );
};

export default ButtonSquare;
