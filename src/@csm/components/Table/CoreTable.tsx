import * as React from "react";
import { useMemo } from "react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from "@tanstack/react-table";

// Custom components
import ListEmptyResult from "@crema/components/AppList/ListEmptyResult";
import TableHeader from "@crema/components/AppTable/TableHeader";
import IntlMessages from "@crema/helpers/IntlMessages";
import { checkPermission } from "@crema/helpers/RouteHelper";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { Status } from "@csm/constants/AppEnums";
import {
  Box,
  MenuItem,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { TbCaretUpDownFilled } from "react-icons/tb";
import MenuAction from "../MenuAction";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

type CustomColumn<T> = Partial<
  ColumnDef<T, any> & { width?: string; isNumber?: boolean }
>;
const StyledTableCell = styled(TableCell)(() => ({
  fontSize: 14,
  padding: 8,
  "&:first-of-type": {
    paddingLeft: 20
  },
  "&:last-of-type": {
    paddingRight: 20
  }
}));

// Function to dynamically generate columns based on interface keys
function createColumnsFromType<T extends { [key: string]: any }>(
  tableName: string,
  obj: T,
  customColumn?: {
    [key: string]: CustomColumn<T>;
  }
): ColumnDef<T, any>[] {
  const keys = Object.keys(obj);
  return keys.map((key) => ({
    header: () => (
      <Typography
        component="div"
        justifyContent="space-between"
        align="center"
        fontSize="14"
        fontWeight="medium"
      >
        <IntlMessages id={`table.${tableName}.${key}`} />
      </Typography>
    ),
    cell: (info) => (
      <Typography>
        {customColumn?.[key]?.isNumber
          ? parseFloat(info.getValue()).formatWithCommas()
          : info.getValue()}
      </Typography>
    ), // Capitalize first letter of the column name
    accessorKey: key as keyof T, // Use the key as accessor
    enableSorting: false,
    id: key,
    ...customColumn?.[key]
  }));
}
export default function CoreTable<T extends { [key: string]: any }>(props: {
  //Set table name for translate header column
  tableName: string;
  tableData: T[];
  defaultValue: T;
  customColumns?: {
    [key: string]: CustomColumn<T>;
  };
  permittedRole?: string[] | string;
  permittedDeleteRole?: string[] | string;
  isOrderAction?: boolean;
  isStop?: boolean;
  showRemove?: boolean;
  loading?: boolean;
  isViewDetail?: boolean;
  showEdit?: boolean;
  handleEdit?: (item: T, index?: number) => void;
  handleRemove?: (item: T) => void;
  handleStop?: (item: T, index?: number) => void;
  onViewDetail?: (item: T) => void;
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
    permittedRole,
    permittedDeleteRole,
    handleEdit,
    handleRemove,
    handleStop,
    showEdit = true,
    onViewDetail,
    isViewDetail = false
  } = props;
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const { user } = useAuthUser();

  const columns: ColumnDef<T, any>[] = useMemo(() => {
    return createColumnsFromType(tableName, defaultValue, customColumns);
  }, [customColumns, defaultValue]);
  const table = useReactTable<T>({
    defaultColumn: defaultValue,
    data: tableData,
    columns,
    state: {
      sorting
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  const hasPermission = useMemo(
    () => checkPermission(permittedRole, user?.role),
    [permittedRole, user?.role]
  );

  const hasDeletePermission = useMemo(
    () => checkPermission(permittedDeleteRole, user?.role),
    [permittedDeleteRole, user?.role]
  );

  return tableData.length && !loading ? (
    <Table sx={{ width: "100%" }} stickyHeader className="table">
      <TableHead>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableHeader key={headerGroup.id}>
            {isOrderAction && hasPermission && (
              <TableCell align="center">...</TableCell>
            )}
            {headerGroup.headers.map((header) => {
              return (
                <TableCell
                  key={header.id}
                  sx={{
                    cursor: "pointer",
                    padding: "16px",
                    width: customColumns?.[header.id]?.width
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
                          desc: <FaChevronDown />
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
        {table.getRowModel().rows.map((row, index) => {
          return (
            <TableRow key={row.id}>
              {isOrderAction && (hasPermission || hasDeletePermission) && (
                <StyledTableCell align="right" width="40px">
                  <MenuAction
                    style={undefined}
                    isStop={!!(isStop && hasPermission)}
                    showRemove={!!(showRemove && hasDeletePermission)}
                    showEdit={!!(showEdit && hasPermission)}
                    status={row.original.status as Status}
                    onEdit={() => handleEdit(row.original, index)}
                    onDelete={() =>
                      hasDeletePermission && handleRemove(row.original)
                    }
                    onStop={() => handleStop(row.original, index)}
                    options={
                      isViewDetail
                        ? [
                          <MenuItem
                            key="detail"
                            sx={{ color: "#0A8A30" }}
                            onClick={() =>
                              onViewDetail && onViewDetail(row.original)
                            }
                            disableRipple
                          >
                            <VisibilityOutlinedIcon sx={{ marginRight: 2 }} />
                            Xem chi tiết
                          </MenuItem>
                        ]
                        : []
                    }
                  ></MenuAction>
                </StyledTableCell>
              )}
              {row.getVisibleCells().map((cell) => {
                return (
                  <StyledTableCell
                    sx={{
                      paddingX: "8px",
                      paddingY: "16px"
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
