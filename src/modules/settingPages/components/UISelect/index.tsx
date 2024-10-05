import styled from "@emotion/styled"
import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem"
import Select, { SelectChangeEvent } from "@mui/material/Select"
import * as React from "react"
interface UISelectProps {
  label: string
}
const UISelect = ({ label }: UISelectProps) => {
  const [age, setAge] = React.useState("")

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value)
  }

  const Label = styled(InputLabel)({
    display: "block",
    marginBottom: "8px",
    fontWeight: 400,
    fontSize: "14px",
  })

  return (
    <div>
      <Label id="demo-simple-select-label">{label}</Label>
      <FormControl fullWidth>
        <Select
          sx={{
            width: "100%",
            height: "40px",
            borderRadius: "4px",
            color: "#000",
            // padding: "10px 16px",
            boxShadow: "none",
            "::placeholder": {
              color: "#959FA3",
            },
            "&:focus": {
              border: "1px solid #E5E7E8",
            },
          }}
          value={age}
          onChange={handleChange}
        >
          <MenuItem value={10}>Đang hoạt động</MenuItem>
          <MenuItem value={20}>Tạm dừng</MenuItem>
        </Select>
      </FormControl>
    </div>
  )
}

export default UISelect
