import { Box, TableHead, TableRow, TableCell, TableBody, Table, Avatar, Link } from "@mui/material";
import { Product } from "@csm/types/OrderHistory";
import { useIntl } from "react-intl";

const DetailTable = ({ products }: { products: Product[] }) => {
    const { messages } = useIntl();

    return (
        <Box sx={{ height: "170px", overflowY: "auto", px: "10px" }}>
            <Table sx={{ minWidth: "object-fit" }}>
                <TableHead>
                    <TableRow sx={{ "& .MuiTableCell-root": { borderBottom: "none", fontSize: "14px", position: "sticky", top: 0, backgroundColor: "white", zIndex: 1 } }}>
                        <TableCell align="left">{messages["table.orderHistoryDetail.product"] as string}</TableCell>
                        <TableCell align="center">{messages["table.orderHistoryDetail.amount"] as string}</TableCell>
                        <TableCell align="left">{messages["table.orderHistoryDetail.unit"] as string}</TableCell>
                        <TableCell align="right">{messages["table.orderHistoryDetail.unitPrice"] as string}</TableCell>
                        <TableCell align="right">{messages["table.orderHistoryDetail.totalPrice"] as string}</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody sx={{ "& .MuiTableCell-root": { borderBottom: "none", fontSize: "14px" } }}>
                    {products.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell align="left" sx={{ display: "flex" }}>
                                <Box
                                    display="flex"
                                    alignItems="center"
                                    maxHeight={"100%"}
                                    width={"fit-content"}
                                >
                                    <Avatar
                                        src={item?.productImage || ""}
                                        alt="Profile Image"
                                        sx={{ width: "auto", height: 25, objectFit: "cover", mr: 2 }}
                                    />
                                    <span>
                                        {item?.productName || ""}
                                    </span>
                                </Box>
                            </TableCell>
                            <TableCell align="center">{item?.quantity || ""}</TableCell>
                            <TableCell align="left">{item?.unit || ""}</TableCell>
                            <TableCell align="right">{item?.unitPrice || ""}</TableCell>
                            <TableCell align="right">{item?.totalPrice || ""}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
}

export default DetailTable;
