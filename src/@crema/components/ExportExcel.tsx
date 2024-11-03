import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import React from "react";
import ButtonRound from "@csm/components/Button/ButtonRound";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useMediaQuery, useTheme } from "@mui/material";
import ExcelFileIcon from "/assets/images/ExcelFile_Icon.svg";

const ExportTableToExcel = <T,>({
  name = "data",
  tableData
}: {
  name: string;
  tableData: T[];
}) => {
  const theme = useTheme();

  const matches = useMediaQuery(theme.breakpoints.up("sm"));

  const exportToExcel = () => {
    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // Convert table data to worksheet
    const ws = XLSX.utils.json_to_sheet(tableData);

    // Append the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "TableData");

    // Generate Excel file and trigger download
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, `${name}.xlsx`);
  };

  return (
    <ButtonRound
      variant="contained"
      sx={{
        backgroundColor: "var(--text-color)",
        "&:hover": {
          backgroundColor: "var(--bg-color3)",
          borderColor: "var(--bg-color3)"
        },
        ".MuiButton-icon": {
          marginRight: matches ? "8px" : "0",
          marginLeft: matches ? "-4px" : "0"
        },
        borderRadius: "30px",
        height: "40px"
      }}
      startIcon={<img src={ExcelFileIcon} alt={"ExcelFile icon"} />}
      onClick={exportToExcel}
    >
      {matches ? <IntlMessages id="superAdmin.user.exportExcel" /> : ""}
    </ButtonRound>
  );
};

export default ExportTableToExcel;
