import TableCell from "@mui/material/TableCell";
import TableHeader from "@crema/components/AppTable/TableHeader";

const TableHeading = () => {
  return (
    <TableHeader>
      <TableCell align="left">Tên loại phân cấp</TableCell>
      <TableCell align="left">Mức phân cấp</TableCell>
      <TableCell align="left">Mã phân cấp</TableCell>
      <TableCell align="left">Giá trị phân cấp</TableCell>
      <TableCell align="left">Phân cấp cha</TableCell>
      <TableCell align="left">Ghi chú</TableCell>
    </TableHeader>
  );
};

export default TableHeading;
