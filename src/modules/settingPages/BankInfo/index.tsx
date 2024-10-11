import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import MenuAction from "@csm/components/MenuAction"
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline"
import { Box } from "@mui/material"
import { useNavigate } from "react-router-dom"
import BankCard from "../../../assets/bank/bank-card.png"

const BankInfo = () => {
  const numberCard = Array.from({ length: 1 })
  const navigate = useNavigate()

  const handleClick = () => {
    navigate("/bank-info/create")
  }

  const handleEdit = () => {
    console.log("Edit")
  }
  const handleDelete = () => {
    console.log("Delete")
  }
  const handleStop = () => {
    console.log("Stop")
  }

  return (
    <>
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
      <Box
        display={"flex"}
        gap={6}
        flexWrap={"wrap"}
        padding={6}
        bgcolor={"#fff"}
        borderRadius={2}
      >
        {numberCard.map((item, index) => (
          <Box
            key={index}
            position={"relative"}
            width={382}
            height={218}
            borderRadius={1}
          >
            <Box component={"img"} src={BankCard} alt="" />
            <MenuAction
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStop={handleStop}
              style={{
                position: "absolute",
                bottom: 15,
                right: 22,
              }}
            />
          </Box>
        ))}

        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          maxWidth={218}
          height={218}
          width={"100%"}
          bgcolor={"#F0F6FF"}
          borderRadius={1}
          flexDirection={"column"}
          gap={"10px"}
          sx={{
            color: "#191B1C",
            fontSize: 14,
            fontWeight: Fonts.BOLD,
            cursor: "pointer",
            "&:hover": {
              bgcolor: "#E3F2FD",
            },
          }}
          onClick={handleClick}
        >
          <AddCircleOutlineIcon
            sx={{
              fontSize: 36,
              color: "#4A8DF6",
              fontWeight: "500",
            }}
          />
          Thêm tài khoản ngân hàng
        </Box>
      </Box>
    </>
  )
}

export default BankInfo
