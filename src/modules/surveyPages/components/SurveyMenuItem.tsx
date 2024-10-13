import { Box, MenuItem } from "@mui/material"

const SurveyMenuItem = ({ value, iconSrc, label }) => (
  <MenuItem
    sx={{
      display: "flex",
      alignItems: "center",
    }}
    value={value}
  >
    <Box
      component="img"
      src={iconSrc}
      sx={{
        width: "16px",
        marginRight: "16px",
        marginTop: "2px",
      }}
      alt=""
    />
    {label}
  </MenuItem>
)

export default SurveyMenuItem
