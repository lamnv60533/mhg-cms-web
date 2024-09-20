import {
  Card,
  Flex,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import * as React from "react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

// Custom components
import { UpDownIcon } from "@chakra-ui/icons";
import { useMemo } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

// Function to dynamically generate columns based on interface keys
function createColumnsFromType<
  T extends { [key: string]: string | number | boolean },
>(
  obj: T,
  customColumn?: {
    [key: string]: Partial<ColumnDef<T, string | number | boolean>>;
  }
): ColumnDef<T, string | number | boolean>[] {
  const keys = Object.keys(obj);
  return keys.map((key) => ({
    header: () => (
      <Text
        justifyContent="space-between"
        align="center"
        fontSize="14"
        color="gray.400"
      >
        {key}
      </Text>
    ),
    cell: (info) => <Text fontSize="13">{info.getValue()}</Text>, // Capitalize first letter of the column name
    accessorKey: key as keyof T, // Use the key as accessor
    enableSorting: false,
    ...customColumn?.[key],
  }));
}
export default function CoreTable<
  T extends { [key: string]: string | number | boolean },
>(props: {
  tableData: T[];
  defaultValue: T;
  customColumns?: {
    [key: string]: Partial<
      ColumnDef<T, string | number | boolean> & { width?: string }
    >;
  };
}) {
  const { tableData, defaultValue, customColumns } = props;
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const columns: ColumnDef<T, string | number | boolean>[] = useMemo(() => {
    return createColumnsFromType(defaultValue, customColumns);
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
  return (
    <Card
      flexDirection="column"
      w="100%"
      px="0px"
      overflowX={{ sm: "scroll", lg: "hidden" }}
    >
      <Table variant="simple" size="sm" color="gray.500" mb="24px" mt="12px">
        <Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <Th
                    key={header.id}
                    colSpan={header.colSpan}
                    pe="20px"
                    cursor="pointer"
                    minW="unset"
                    width={customColumns?.[header.id]?.width}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Flex
                      justifyContent="space-between"
                      align="center"
                      fontSize={{ sm: "10px", lg: "12px" }}
                      color="gray.400"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {(header.column.getCanSort() &&
                        {
                          asc: <FaChevronUp />,
                          desc: <FaChevronDown />,
                        }[header.column.getIsSorted() as string]) ?? (
                        <UpDownIcon />
                      )}
                    </Flex>
                  </Th>
                );
              })}
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row) => {
            return (
              <Tr key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  return (
                    <Td
                      py="3px"
                      key={cell.id}
                      fontSize={{ sm: "14px" }}
                      minW={{ sm: "50px", md: "50px", lg: "auto" }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </Td>
                  );
                })}
              </Tr>
            );
          })}
        </Tbody>
      </Table>
    </Card>
  );
}
