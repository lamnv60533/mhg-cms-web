import ListEmptyResult from "@crema/components/AppList/ListEmptyResult";
import {
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";
import * as React from "react";
import { useIntl } from "react-intl";

const StyledTableHead = styled(TableCell)(() => ({
  fontSize: 14,
  padding: 8,
  backgroundColor: "#F9F9F9",
  height: 55,
  "&:first-of-type": {
    paddingLeft: 20
  },
  "&:last-of-type": {
    paddingRight: 20
  }
}));

const StyledTableBody = styled(TableCell)(() => ({
  fontSize: 14,
  padding: 8,
  height: 55,
  "&:first-of-type": {
    paddingLeft: 20
  },
  "&:last-of-type": {
    paddingRight: 20
  }
}));

function Row(props: { row }) {
  const { row } = props;

  return (
    <React.Fragment>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <StyledTableBody component="th" scope="row">
          {row.name}
        </StyledTableBody>
        <StyledTableBody>{row.level}</StyledTableBody>
        <StyledTableBody>{row.code}</StyledTableBody>
        <StyledTableBody>{row.value}</StyledTableBody>
        <StyledTableBody>{row.parent}</StyledTableBody>
        <StyledTableBody>{row.note}</StyledTableBody>
      </TableRow>
      {row.suCategory.length > 0 &&
        row.suCategory.map((sub, index) => (
          <TableRow
            key={sub.id}
            sx={{
              borderBottom:
                index + 1 === row.suCategory.length &&
                "2px solid rgba(224, 224, 224, 1)"
            }}
          >
            <StyledTableBody component="th" scope="row">
              {sub?.name || ""}
            </StyledTableBody>
            <StyledTableBody>2</StyledTableBody>
            <StyledTableBody>{sub?.async_id || ""}</StyledTableBody>
            <StyledTableBody>{sub?.name || ""}</StyledTableBody>
            <StyledTableBody>{row?.name || ""}</StyledTableBody>
            <StyledTableBody>{sub?.note || ""}</StyledTableBody>
          </TableRow>
        ))}
    </React.Fragment>
  );
}

export default function TableNested({ dataTable, loading }) {
  const { formatMessage } = useIntl();
  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.name" })}
            </StyledTableHead>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.level" })}
            </StyledTableHead>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.code" })}
            </StyledTableHead>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.value" })}
            </StyledTableHead>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.parent" })}
            </StyledTableHead>
            <StyledTableHead>
              {formatMessage({ id: "table.industry.note" })}
            </StyledTableHead>
          </TableRow>
        </TableHead>
        {loading ? (
          <ListEmptyResult loading={loading} />
        ) : (
          <TableBody>
            {dataTable.map((row) => (
              <Row key={row.id} row={row} />
            ))}
          </TableBody>
        )}
      </Table>
    </TableContainer>
  );
}
