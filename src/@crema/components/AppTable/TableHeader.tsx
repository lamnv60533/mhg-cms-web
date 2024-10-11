import TableRow from "@mui/material/TableRow"
import React, { ReactNode } from "react"

import { Fonts } from "@crema/constants/AppEnums"
import { styled } from "@mui/material/styles"

const TableHeaderRow = styled(TableRow)(({ theme }) => {
  return {
    "& th": {
      backgroundColor: "#F9F9F9",
      fontSize: 14,
      padding: "15px 8px",
      fontWeight: Fonts.SEMI_BOLD,
      color: theme.palette.text.primary,
      "&:first-of-type": {
        paddingLeft: 20,
      },
      "&:last-of-type": {
        paddingRight: 20,
      },
    },
  }
})

type TableHeaderProps = {
  children: ReactNode

  [x: string]: any
}

const TableHeader: React.FC<TableHeaderProps> = ({ children, ...rest }) => {
  return <TableHeaderRow {...rest}>{children}</TableHeaderRow>
}

export default TableHeader
