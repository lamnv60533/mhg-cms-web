import { MenuItem, Select, Typography } from "@mui/material"
import { SurveyItem } from "./Survey.styles"

const SurveyImg = ({valueAnswer,onAnswer}) => {
  return (
    <SurveyItem>
      <Typography
        sx={{
          paddingLeft: "30px",
          color: "#000000",
          fontSize: "16px",
        }}
      >
        Số lượng file hình cần chụp
      </Typography>
      <Select
        onChange={onAnswer}
        labelId="demo-controlled-open-select-label"
        id="demo-controlled-open-select"
        defaultValue={1}
        value={+valueAnswer}
        sx={{
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
        }}
      >
        <MenuItem value={1}>1</MenuItem>
        <MenuItem value={2}>2</MenuItem>
        <MenuItem value={3}>3</MenuItem>
      </Select>
    </SurveyItem>
  )
}
export default SurveyImg
