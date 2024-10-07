import { IndustryTableType } from "@crema/types/models/setting/Industry"
import Box from "@mui/material/Box"
import { styled } from "@mui/material/styles"
import TableCell from "@mui/material/TableCell"
import TableRow from "@mui/material/TableRow"

const StyledTableCell = styled(TableCell)(() => ({
  fontSize: 14,
  padding: "15px 8px",
  "&:first-of-type": {
    paddingLeft: 20,
  },
  "&:last-of-type": {
    paddingRight: 20,
  },
}))

type TableItemProps = {
  data: IndustryTableType
}

const TableItem: React.FC<TableItemProps> = ({ data }) => {

  return (
    <TableRow key={data.id} className="item-hover">
      <StyledTableCell align="left">{data.levelCategory}</StyledTableCell>
      <StyledTableCell align="left">{data.levelCode}</StyledTableCell>
      <StyledTableCell align="left">{data.levelName}</StyledTableCell>
      <StyledTableCell align="left">{data.levelValue}</StyledTableCell>
      <StyledTableCell align="left">{data.parentLevel}</StyledTableCell>
      <StyledTableCell align="left">
        <Box
          sx={{
            padding: "3px 5px",
            borderRadius: 1,
            fontSize: 14,
            display: "inline-block",
          }}
        >
          {data.notes}
        </Box>
      </StyledTableCell>
    </TableRow>
  )
}

export default TableItem
