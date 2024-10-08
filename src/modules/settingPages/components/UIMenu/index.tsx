import DeleteIcon from "@mui/icons-material/Delete"
import DescriptionIcon from "@mui/icons-material/Description"
import EditIcon from "@mui/icons-material/Edit"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import Button from "@mui/material/Button"
import Menu, { MenuProps } from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import { alpha, styled } from "@mui/material/styles"
import { CSSProperties, useState } from "react"

interface UIMenuProps {
  style: CSSProperties
  onEdit: () => void
  onDelete: () => void
  onStop: () => void
}

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "left",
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
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 14,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
    ...theme.applyStyles("dark", {
      color: theme.palette.grey[300],
    }),
  },
}))

const UIMenu = ({ style, onEdit, onDelete, onStop }: UIMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = (onClick: () => void) => {
    setAnchorEl(null)
    onClick()
  }

  return (
    <div>
      <Button
        sx={{
          bgcolor: "#005CE8",
          minWidth: "40px",
          height: "40px",
          borderRadius: "50%",
          ":hover": {
            opacity: 0.8,
            backgroundColor: "#005CE8",
          },
          ...style,
        }}
        onClick={handleClick}
      >
        <MoreVertIcon
          sx={{
            color: "#fff",
            fontSize: "20px",
          }}
        />
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => {
            handleClose(onEdit)
          }}
          disableRipple
        >
          <EditIcon />
          Chỉnh sửa
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose(onDelete)
          }}
          disableRipple
        >
          <DeleteIcon />
          Xóa
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleClose(onStop)
          }}
          disableRipple
        >
          <DescriptionIcon />
          Ngưng hoạt động
        </MenuItem>
      </StyledMenu>
    </div>
  )
}

export default UIMenu
