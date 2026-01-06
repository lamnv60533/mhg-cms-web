import { defaultTheme } from "@crema/constants/defaultConfig";
import { checkPermission } from "@crema/helpers/RouteHelper";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { RestartAlt } from "@mui/icons-material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Box, MenuItem } from "@mui/material";
import Button from "@mui/material/Button";
import Menu, { MenuProps } from "@mui/material/Menu";
import { alpha, styled } from "@mui/material/styles";
import { CSSProperties, useMemo, useState } from "react";
import EditIcon from "/src/assets/icon/edit.svg";
import StopIcon from "/src/assets/icon/page_stop.svg";
import TrashIcon from "/src/assets/icon/trash.svg";

interface MenuActionProps {
  style?: CSSProperties;
  onEdit: () => void;
  onDelete: () => void;
  onStop?: (value: Status) => void;
  status?: Status;
  options?: React.ReactNode[];
  isStop?: boolean;
  showRemove?: boolean;
  permittedRole?: string[] | string;
  showEdit?: boolean;
  editLabel?: string;
}

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right"
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "left"
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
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

const MenuAction = ({
  status = Status.active,
  showRemove = true,
  style,
  onEdit,
  onDelete,
  onStop,
  permittedRole,
  options,
  isStop = true,
  showEdit = true,
  editLabel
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
      <Button
        sx={{
          bgcolor: open ? "#005CE8" : "transparent",
          minWidth: "40px",
          height: "40px",
          borderRadius: "50%",
          ...style
        }}
        onClick={handleClick}
      >
        <MoreVertIcon
          sx={{
            color: open ? "#fff" : defaultTheme.theme.palette.primary,
            fontSize: "20px"
          }}
        />
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button"
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {options ?? []}
        {hasPermission && (
          <Box>
            {showEdit && (
              <MenuItem
                key="edit"
                sx={{
                  color: "#328EB2"
                }}
                onClick={() => {
                  handleAction(onEdit);
                }}
                disableRipple
              >
                <img src={EditIcon} alt="" />
                {editLabel ? editLabel : "Chỉnh sửa"}
              </MenuItem>
            )}

            {showRemove && (
              <MenuItem
                key="remove"
                sx={{
                  color: "#E84646"
                }}
                onClick={() => {
                  handleAction(onDelete);
                }}
                disableRipple
              >
                <img src={TrashIcon} alt="" />
                Xóa
              </MenuItem>
            )}

            {isStop && (
              <MenuItem
                key="stop"
                sx={{
                  color: "#777D7F"
                }}
                onClick={() => {
                  handleAction(() => onStop(mapStatus[status]?.oposite));
                }}
                disableRipple
              >
                {status === Status.active ? (
                  <img src={StopIcon} alt="" />
                ) : (
                  <RestartAlt />
                )}
                {mapStatus[mapStatus[status]?.oposite]?.text}
              </MenuItem>
            )}
          </Box>
        )}
      </StyledMenu>
    </Box>
  );
};

export default MenuAction;
