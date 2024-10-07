import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import AppTableContainer from "@crema/components/AppTableContainer";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import { styled, TableCell } from "@mui/material";
import TableHeader from "@crema/components/AppTable/TableHeader.tsx";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import TableRow from "@mui/material/TableRow";
import OrderActions from "@csm/components/ListingTable/OrderActions.tsx";

const StyledTableCell = styled(TableCell)((props) => ({
  fontSize: 14,
  padding: 8,
  "&:last-of-type": {
    paddingRight: 20,
  },
  ...props.style,
}));
type TableProps<T> = {
  data: T[];
  tableConfig: (data?: T) => ListingTableData[];
  isOrder?: boolean;
  isStop?: boolean;
};

const ListingTable = <T,>({
  data,
  tableConfig,
  isOrder,
  isStop = true,
}: TableProps<T>) => {
  return (
    <AppTableContainer>
      <Table stickyHeader className="table">
        <TableHead>
          <TableHeader>
            {isOrder && <TableCell align="center">...</TableCell>}
            {tableConfig().map((item) => (
              <TableCell align="left" {...item.tableHeaderProps}>
                <IntlMessages id={item.title} />
              </TableCell>
            ))}
          </TableHeader>
        </TableHead>
        <TableBody>
          {data?.map((item, index) => (
            <TableRow key={index} className="item-hover">
              {isOrder && (
                <StyledTableCell align="right" width="40px">
                  <OrderActions isStop={isStop} />
                </StyledTableCell>
              )}
              {tableConfig(item).map((config, index) => (
                <StyledTableCell
                  key={`config${config.title}${index}`}
                  align="left"
                  {...config.tableCellProps}
                >
                  {config.content}
                </StyledTableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </AppTableContainer>
  );
};

export default ListingTable;
