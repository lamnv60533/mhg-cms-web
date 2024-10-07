import React from "react";
import { TableCellProps } from "@mui/material";

export interface ListingTableData {
  title: string;
  content: string | React.ReactNode;
  tableCellProps?: TableCellProps;
  tableHeaderProps?: TableCellProps;
}
