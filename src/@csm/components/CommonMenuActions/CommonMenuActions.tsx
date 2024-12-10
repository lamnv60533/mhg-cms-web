import { checkPermission } from "@crema/helpers/RouteHelper";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { Box, MenuItem, Typography } from "@mui/material";
import Menu, { MenuProps } from "@mui/material/Menu";
import { alpha, styled } from "@mui/material/styles";
import { UploadSimple } from "@phosphor-icons/react";
import { CSSProperties, useMemo, useState } from "react";
import ButtonRound from "../Button/ButtonRound";

interface MenuActionProps {
  style?: CSSProperties;
  name?: string;
  options?: {
    name: string;
    value: string | number;
    onCLick: () => void;
  }[];
  permittedRole?: string[] | string;
}

const StyledMenu = styled((props: MenuProps) => (
  <Menu elevation={0} {...props} />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(2),
    minWidth: 180,
    color: "rgb(55, 65, 81)",
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0"
    },
    "& .MuiMenuItem-root": {
      "& img": {
        marginRight: "8px"
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        )
      }
    },
    ...theme.applyStyles("dark", {
      color: theme.palette.grey[300]
    })
  }
}));

const CommonMenuActions = ({
  style,
  name,
  permittedRole,
  options
}: MenuActionProps) => {
  const { user } = useAuthUser();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleAction = (action: () => void) => {
    setAnchorEl(null);
    action();
  };
  const hasPermission: boolean = useMemo(() => {
    return checkPermission(permittedRole, user?.role);
  }, [permittedRole, user?.role]);

  if (!hasPermission && !options) {
    return null;
  }
  return (
    <Box>
      <ButtonRound onClick={handleClick}>
        <UploadSimple width={20} height={20} />
        <Typography ml={"8px"} mt="-2px">
          {name}
        </Typography>
      </ButtonRound>

      <StyledMenu
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}
        id="demo-customized-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            onClick={() => {
              handleAction(option.onCLick);
            }}
            disableRipple
          >
            {option.name}
          </MenuItem>
        ))}
      </StyledMenu>
    </Box>
  );
};

export default CommonMenuActions;
