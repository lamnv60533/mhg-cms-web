import ListEmptyResult from "@crema/components/AppList/ListEmptyResult";
import {
  Box,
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
  const { formatMessage } = useIntl();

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
      <TableRow>
        {row.suCategory.length > 0 && (
          <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
            <Box sx={{ margin: 1 }}>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.name" })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.level" })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.code" })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.value" })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.parent" })}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "600" }}>
                      {formatMessage({ id: "table.industry.note" })}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.suCategory.map((sub, index) => (
                    <TableRow
                      key={sub.id}
                      sx={{
                        "&:last-child td, &:last-child th": {
                          borderBottom: "none"
                        }
                      }}
                    >
                      <TableCell component="th" scope="row">
                        {sub?.name || ""}
                      </TableCell>
                      <TableCell>2</TableCell>
                      <TableCell>{sub?.async_id || ""}</TableCell>
                      <TableCell>{sub?.name || ""}</TableCell>
                      <TableCell>{row?.name || ""}</TableCell>
                      <TableCell>{sub?.note || ""}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </TableCell>
        )}
      </TableRow>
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
