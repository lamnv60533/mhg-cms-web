import AppTableContainer from "@crema/components/AppTableContainer"
import { IndustryTableType } from "@crema/types/models/setting/Industry"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableHead from "@mui/material/TableHead"
import TableHeading from "./TableHeading"
import TableItem from "./TableItem"

type IndustryTableProps = {
  orderData: IndustryTableType[]
}

const IndustryTable: React.FC<IndustryTableProps> = ({ orderData }) => {
  return (
    <AppTableContainer>
      <Table stickyHeader className="table">
        <TableHead>
          <TableHeading />
        </TableHead>
        <TableBody>
          {orderData.map((data: any) => (
            <TableItem data={data} key={data.id} />
          ))}
        </TableBody>
      </Table>
    </AppTableContainer>
  )
}

export default IndustryTable
