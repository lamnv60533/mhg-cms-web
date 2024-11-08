import { Box, TableHead, TableRow, TableCell, TableBody, Table } from "@mui/material";

const orderData = [
    { name: "Sản phẩm 1", quantity: 1, unit: "Gói", price: 20000, total: 20000 },
    { name: "Sản phẩm 2", quantity: 2, unit: "Gói", price: 30000, total: 60000 }
];

const DetailTable = () => {

    return (
        <Box sx={{ width: "100%" }}>
            <Table sx={{ minWidth: 650 }}>
                <TableHead>
                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "none", fontSize: "14px" } }}>
                        <TableCell align="center">Sản phẩm</TableCell>
                        <TableCell align="center">Số lượng</TableCell>
                        <TableCell align="center">Đơn vị</TableCell>
                        <TableCell align="center">Đơn giá</TableCell>
                        <TableCell align="center">Thành tiền</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ "& .MuiTableCell-root": { borderBottom: "none", fontSize: "14px" } }}>
                    {orderData.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell align="center">{item.name}</TableCell>
                            <TableCell align="center">{item.quantity}</TableCell>
                            <TableCell align="center">{item.unit}</TableCell>
                            <TableCell align="center">{item.price.toLocaleString()}</TableCell>
                            <TableCell align="center">{item.total.toLocaleString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
}

export default DetailTable;