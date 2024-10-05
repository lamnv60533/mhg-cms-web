import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import { Box, Button } from "@mui/material"
import { bankList } from "../../../utils/constant"
import UIInput from "../components/UIInput"
import UISelect from "../components/UISelect"
import UISelectSearch from "../components/UISelectSearch"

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
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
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
          <UIButton content={"Hủy"} />
          <UIButton content={"Lưu"} />
        </Box>
      </Box>
      <Box
        display={"grid"}
        gridTemplateColumns={"repeat(3, 1fr)"}
        gap={5}
        padding={"40px 28px 80px"}
        bgcolor={"#fff"}
        borderRadius={2}
      >
        <UISelectSearch
          label={"Ngân hàng (*)"}
          placeholder="Ngân hàng"
          options={bankList}
        />
        <UIInput label={"Số tài khoản (*)"} placeholder="Số tài khoản" />
        <UIInput
          label={"Tên chủ tài khoản (*)"}
          placeholder="Tên chủ tài khoản"
        />
        <UISelect label="Trạng thái (*)" />
        <UIInput label={"Ghi chú"} placeholder="Ghi chú" />
      </Box>
    </>
  )
}

export default BankInfoCreate
