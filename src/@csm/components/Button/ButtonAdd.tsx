import { checkPermission } from "@crema/helpers/RouteHelper";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { ButtonProps, Typography } from "@mui/material";
import { useMemo } from "react";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import ButtonRound from "./ButtonRound";

const ButtonAdd = ({
  permittedRole,
  onClick,
  title,
  isIcon = true,
  ...props
}: {
  isIcon?: boolean;
  permittedRole?: string | string[];
  onClick: () => void;
  title?: string;
} & ButtonProps) => {
  const { user } = useAuthUser();
  const { messages } = useIntl();
  const hasPermission = useMemo(
    () => checkPermission(permittedRole, user?.role),
    [permittedRole, user?.role]
  );

  if (!hasPermission) {
    return null;
  }

  return (
    <ButtonRound onClick={onClick} {...props}>
      {isIcon && (
        <BsPlusLg
          style={{
            marginRight: 5,
            marginTop: 3
          }}
        />
      )}
      <Typography lineHeight={1}>
        {title ?? (messages["common.addNew"] as string)}
      </Typography>
    </ButtonRound>
  );
};

export default ButtonAdd;
