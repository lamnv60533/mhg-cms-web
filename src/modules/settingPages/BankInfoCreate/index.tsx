import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import ButtonRound from "@csm/components/Button/ButtonRound"
import { Box } from "@mui/material"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"
import { bankList } from "../../../utils/constant"
import UIInput from "../components/UIInput"
import UISelect from "../components/UISelect"
import UISelectSearch from "../components/UISelectSearch"

const BankInfoCreate = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()

  const handleBack = () => {
    navigate(-1) // Navigate back to the previous page
  }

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
          <IntlMessages id="settings.bank.create" onBack={handleBack} />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={() => {}} customVariant="secondary">
            {messages["common.cancel"] as string}
          </ButtonRound>
          <ButtonRound onClick={() => {}} customVariant="primary">
            {messages["common.save"] as string}
          </ButtonRound>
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
          label={`${messages["settings.bank.bank"] as string} (*)`}
          placeholder={messages["settings.bank.bank"] as string}
          options={bankList}
        />
        <UIInput
          label={`${messages["settings.bank.accountNumber"] as string} (*)`}
          placeholder={messages["settings.bank.accountNumber"] as string}
        />
        <UIInput
          label={`${messages["settings.bank.accountName"] as string} (*)`}
          placeholder={messages["settings.bank.accountName"] as string}
        />
        <UISelect label={`${messages["settings.bank.status"] as string} (*)`} />
        <UIInput
          label={`${messages["settings.bank.note"] as string} (*)`}
          placeholder={messages["settings.bank.note"] as string}
        />
      </Box>
    </>
  )
}

export default BankInfoCreate
