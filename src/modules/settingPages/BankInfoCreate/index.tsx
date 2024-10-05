import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import { Box, Button } from "@mui/material"

const UIButton = ({ content }) => {
  return (
    <Button
      sx={{
        minWidth: 142,
        height: 40,
        padding: "5px 24px",
        borderRadius: "160px",
        border: "1px solid #005CE8",
        color: "#005CE8",
        fontSize: 14,
        fontWeight: Fonts.MEDIUM,
        backgroundColor: "#F5F7FE",
      }}
    >
      {content}
    </Button>
  )
}

const BankInfoCreate = () => {
  return (
    <>
      <Box display={"flex"} justifyContent={"space-between"}>
        <Box
          component="h2"
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD,
          }}
        >
          <IntlMessages id="settings.bank.title" />
        </Box>
        <Box display={"flex"} gap={2}>
          <UIButton  content={"Hủy"}/>
          <UIButton  content={"Lưu"}/>
        </Box>
      </Box>
      <Box
        display={"flex"}
        gap={6}
        padding={6}
        bgcolor={"#fff"}
        borderRadius={2}
      >
       
        
      </Box>
    </>
  )
}

export default BankInfoCreate
