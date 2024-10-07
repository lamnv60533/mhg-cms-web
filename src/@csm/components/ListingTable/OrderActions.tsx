import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import editIcon from "/assets/images/NotePencil.svg";
import Trash from "/assets/images/Trash.svg";
import FileX from "/assets/images/FileX.svg";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";

type OrderActionProps = {
  isStop?: boolean;
};

const OrderActions = ({ isStop = true }: OrderActionProps) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <IconButton
        aria-controls="alpha-menu"
        aria-haspopup="true"
        onClick={handleClick}
        sx={{
          width: "40px",
          height: "40px",
          ":hover": {
            backgroundColor: "#005CE8",
            color: "white",
          },
        }}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="alpha-menu"
        anchorEl={anchorEl}
        keepMounted
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
      >
        <MenuItem
          style={{ fontSize: 14, color: "#328EB2" }}
          onClick={() => navigate("/ecommerce/orders")}
        >
          <img src={editIcon} alt="edit icon" style={{ marginRight: "8px" }} />
          <IntlMessages id="seniorAdmin.user.tableHeader.edit" />
        </MenuItem>
        <MenuItem
          style={{ fontSize: 14, color: "#E84646" }}
          onClick={handleClose}
        >
          <img src={Trash} alt="trash icon" style={{ marginRight: "8px" }} />
          <IntlMessages id="seniorAdmin.user.tableHeader.delete" />
        </MenuItem>
        {isStop && (
          <MenuItem
            style={{ fontSize: 14, color: "#777D7F" }}
            onClick={handleClose}
          >
            <img src={FileX} alt="file icon" style={{ marginRight: "8px" }} />
            <IntlMessages id="seniorAdmin.user.tableHeader.stop" />
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
};
export default OrderActions;
