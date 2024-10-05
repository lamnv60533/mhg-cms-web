import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import editIcon from "/assets/images/NotePencil.svg";
import Trash from "/assets/images/Trash.svg";
import FileX from "/assets/images/FileX.svg";

const OrderActions = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const { messages } = useIntl();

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
          {messages["seniorAdmin.user.tableHeader.edit"] as string}
        </MenuItem>
        <MenuItem
          style={{ fontSize: 14, color: "#E84646" }}
          onClick={handleClose}
        >
          <img src={Trash} alt="trash icon" style={{ marginRight: "8px" }} />
          {messages["seniorAdmin.user.tableHeader.delete"] as string}
        </MenuItem>
        <MenuItem
          style={{ fontSize: 14, color: "#777D7F" }}
          onClick={handleClose}
        >
          <img src={FileX} alt="file icon" style={{ marginRight: "8px" }} />
          {messages["seniorAdmin.user.tableHeader.stop"] as string}
        </MenuItem>
      </Menu>
    </Box>
  );
};
export default OrderActions;
