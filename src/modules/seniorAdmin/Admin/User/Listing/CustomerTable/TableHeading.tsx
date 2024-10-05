import { TableCell } from "@mui/material";
import TableHeader from "@crema/components/AppTable/TableHeader";
import { useIntl } from "react-intl";

const TableHeading = () => {
  const { messages } = useIntl();

  return (
    <TableHeader>
      <TableCell align="center">...</TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.fullName"] as string}
      </TableCell>{" "}
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.userName"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.email"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.phoneNumber"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.birthDay"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.role"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.status"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.creator"] as string}
      </TableCell>
      <TableCell align="left">
        {messages["seniorAdmin.user.tableHeader.creationDate"] as string}
      </TableCell>
    </TableHeader>
  );
};

export default TableHeading;
