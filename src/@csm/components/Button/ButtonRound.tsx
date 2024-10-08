import { Fonts } from "@crema/constants/AppEnums"
import { variantButton } from "@crema/constants/defaultConfig"
import { Button, ButtonProps, Typography } from "@mui/material"

interface ButtonRoundProps extends ButtonProps {
  customVariant?: "primary" | "secondary"
}

const ButtonRound: React.FC<ButtonRoundProps> = ({
  children,
  onClick,
  customVariant = "primary",
  ...rest
}) => {
  return (
    <Button
      sx={{
        minWidth: 142,
        height: 40,
        padding: "5px 24px",
        borderRadius: "160px",
        fontSize: 14,
        border: "1px solid #005CE8",
        fontWeight: Fonts.MEDIUM,
        ...variantButton[customVariant],
      }}
      onClick={onClick}
      {...rest}
    >
      {typeof children === "string" ? (
        <Typography>{children}</Typography>
      ) : (
        children
      )}
    </Button>
  )
}

export default ButtonRound
