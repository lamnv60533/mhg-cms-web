import * as React from "react";
import { useMemo } from "react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

// Custom components
import ListEmptyResult from "@crema/components/AppList/ListEmptyResult";
import TableHeader from "@crema/components/AppTable/TableHeader";
import IntlMessages from "@crema/helpers/IntlMessages";
import { Status } from "@csm/constants/AppEnums";
import {
  Box,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { TbCaretUpDownFilled } from "react-icons/tb";
import MenuAction from "../MenuAction";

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

// Function to dynamically generate columns based on interface keys
function createColumnsFromType<
  T extends { [key: string]: string | number | boolean | string[] },
>(
  tableName: string,
  obj: T,
  customColumn?: {
    [key: string]: Partial<ColumnDef<T, string | number | boolean | string[]>>;
  }
): ColumnDef<T, string | number | boolean | string[]>[] {
  const keys = Object.keys(obj);
  return keys.map((key) => ({
    header: () => (
      <Typography
        justifyContent="space-between"
        align="center"
        fontSize="14"
        fontWeight="medium"
      >
        <IntlMessages id={`table.${tableName}.${key}`} />
      </Typography>
    ),
    cell: (info) => <Typography>{info.getValue()}</Typography>, // Capitalize first letter of the column name
    accessorKey: key as keyof T, // Use the key as accessor
    enableSorting: false,
    id: key,
    ...customColumn?.[key],
  }));
}
export default function CoreTable<
  T extends { [key: string]: string | number | boolean | string[] },
>(props: {
  //Set table name for translate header column
  tableName: string;
  tableData: T[];
  defaultValue: T;
  customColumns?: {
    [key: string]: Partial<
      ColumnDef<T, string | number | boolean | string[]> & { width?: string }
    >;
  };
  isOrderAction?: boolean;
  isStop?: boolean;
  showRemove?: boolean;
  loading?: boolean;
  handleEdit?: (item: T) => void;
  handleRemove?: (item: T) => void;
  handleStop?: (item: T) => void;
}) {
  const {
    tableName,
    tableData,
    defaultValue,
    customColumns,
    isOrderAction,
    loading,
    isStop = true,
    showRemove,
    handleEdit,
    handleRemove,
    handleStop,
  } = props;
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const columns: ColumnDef<T, string | number | boolean | string[]>[] =
    useMemo(() => {
      return createColumnsFromType(tableName, defaultValue, customColumns);
    }, [customColumns, defaultValue]);
  const table = useReactTable<T>({
    defaultColumn: defaultValue,
    data: tableData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  return tableData.length ? (
    <Table sx={{ width: "100%" }} stickyHeader className="table">
      <TableHead>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableHeader key={headerGroup.id}>
            {isOrderAction && <TableCell align="center">...</TableCell>}
            {headerGroup.headers.map((header) => {
              return (
                <TableCell
                  key={header.id}
                  sx={{
                    cursor: "pointer",
                    padding: "16px",
                    width: customColumns?.[header.id]?.width,
                  }}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <Box display="flex" justifyContent="space-between">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    <Box paddingRight="5px">
                      {(header.column.getCanSort() &&
                        {
                          asc: <FaChevronUp />,
                          desc: <FaChevronDown />,
                        }[header.column.getIsSorted() as string]) ?? (
                        <TbCaretUpDownFilled />
                      )}
                    </Box>
                  </Box>
                </TableCell>
              );
            })}
          </TableHeader>
        ))}
      </TableHead>
      <TableBody>
        {table.getRowModel().rows.map((row) => {
          return (
            <TableRow key={row.id}>
              {isOrderAction && (
                <StyledTableCell align="right" width="40px">
                  <MenuAction
                    style={undefined}
                    isStop={isStop}
                    showRemove={showRemove}
                    status={row.original.status as Status}
                    onEdit={() => handleEdit(row.original)}
                    onDelete={() => handleRemove(row.original)}
                    onStop={() => handleStop(row.original)}
                  ></MenuAction>
                </StyledTableCell>
              )}
              {row.getVisibleCells().map((cell) => {
                return (
                  <StyledTableCell
                    sx={{
                      padding: "8px",
                    }}
                    key={cell.id}
                  >
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      fontSize={{ sm: "14px" }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </Box>
                  </StyledTableCell>
                );
              })}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  ) : (
    <ListEmptyResult loading={loading} />
  );
}
