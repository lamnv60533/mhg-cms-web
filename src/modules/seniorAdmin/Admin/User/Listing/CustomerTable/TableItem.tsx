import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Box from "@mui/material/Box";
import OrderActions from "./OrderActions";
import { styled } from "@mui/material/styles";
import { UserDataType } from "@crema/types/models/admin/UserApp.ts";
import { adminStatus } from "@crema/constants/AppEnums.ts";
import { Stack } from "@mui/material";

const StyledTableCell = styled(TableCell)(() => ({
  fontSize: 14,
  padding: 8,
  "&:first-of-type": {
    paddingLeft: 20,
  },
  "&:last-of-type": {
    paddingRight: 20,
  },
}));

type TableItemProps = {
  data: UserDataType;
};

const TableItem: React.FC<TableItemProps> = ({ data }) => {
  return (
    <TableRow key={data.fullName} className="item-hover">
      <StyledTableCell align="right">
        <OrderActions />
      </StyledTableCell>
      <StyledTableCell component="th" scope="row">
        <Box
          sx={{
            color: "primary.main",
            borderBottom: (theme) => `1px solid ${theme.palette.primary.main}`,
            display: "inline-block",
          }}
        >
          {data.fullName}
        </Box>
      </StyledTableCell>
      <StyledTableCell align="left">{data.userName}</StyledTableCell>
      <StyledTableCell align="left">{data.email}</StyledTableCell>
      <StyledTableCell align="left">{data.phoneNumber}</StyledTableCell>
      <StyledTableCell align="left">{data.birthDay}</StyledTableCell>
      <StyledTableCell align="left">{data.role}</StyledTableCell>
      <StyledTableCell align="left">
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{
            borderRadius: "10px",
            width: "140px",
            height: "40px",
            backgroundColor:
              data.status === adminStatus.running ? "#E9FFDB" : "#FFF0EC",
            color: data.status === adminStatus.running ? "#0A8A30" : "#F35F4C",
          }}
        >
          {data.status}
        </Stack>
      </StyledTableCell>
      <StyledTableCell align="left">{data.creator}</StyledTableCell>
      <StyledTableCell align="left">{data.creationDate}</StyledTableCell>
    </TableRow>
  );
};

export default TableItem;
