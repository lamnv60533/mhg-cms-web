import { Fonts, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import MenuAction from "@csm/components/MenuAction";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import BankCard from "../../../assets/bank/bank-card.png";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import { BankInfoRequest, BankData } from "@csm/types/BankSetting";
import AppLoader from "@crema/components/AppLoader";
import ChipIcon from "/src/assets/icon/chip.svg";
import SubTractIcon from "/src/assets/icon/subtract.svg";
import BgBank from "/src/assets/bank/bg-bank.jpeg";
import { BsBox } from "react-icons/bs";
import BankBadge from "@csm/components/Badge/BankBadge";

const BankInfo = () => {
  const navigate = useNavigate();
  const {
    data: banksData,
    loading,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<BankInfoRequest, BankData>({
    url: "/bank",
    mapData: (item) => {
      return {
        id: item?.id || "",
        bank: item?.name || "",
        accountNumber: item?.name || "",
        accountName: item?.name || "",
        status: item?.is_active || "",
        note: item?.descriptions || ""
      };
    },
    permittedRole: [RoutePermittedRoleWrite.Bank]
  });

  const handleClick = () => {
    navigate("/bank-info/create");
  };

  const handleStop = () => {
    console.log("Stop");
  };

  return loading ? (
    <AppLoader />
  ) : (
    <>
      <Box
        component="h2"
        sx={{
          color: "#191B1C",
          mb: { xs: 4, sm: 4, xl: 6 },
          fontSize: 20,
          fontWeight: Fonts.BOLD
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
        {banksData.map((item, index) => (
          <Box
            key={index}
            position={"relative"}
            width={"382px"}
            height={"218px"}
            padding={"25px 27px"}
            borderRadius={1}
            sx={{
              backgroundImage: `url(${BgBank})`,
              backgroundSize: 'cover',
              backgroundPosition: 'top left',
            }}
          >
            <Typography sx={{
              color: "#fff",
              fontSize: 15,
              fontWeight: Fonts.BOLD,
              textTransform: "uppercase",
              width: "70%",
              wordWrap: "break-word"
            }}>{item.bank}</Typography>
            <Box>
              <Typography sx={{
                position: "absolute",
                top: 115,
                color: "#fff",
                fontSize: 22,
                fontWeight: Fonts.REGULAR,
              }}>{item.accountNumber}</Typography>
            </Box>
            <Box>
              <Typography sx={{
                position: "absolute",
                bottom: 25,
                color: "#fff",
                fontSize: 15,
                textTransform: "uppercase",
                fontWeight: Fonts.MEDIUM
              }}>{item.accountName}</Typography>
            </Box>
            <Box
              component={"img"}
              src={ChipIcon}
              alt=""
              sx={{
                position: "absolute",
                top: 60,
                right: 27,
                width: 40,
                height: 40,
              }}
            />
            {/* <Box>
            sx={{
                backgroundColor: "red",
                position: "absolute",
                top: 40,
                right: 27,
                width: 40,
                height: 40,
              }}
            </Box> */}
            <BankBadge backgroundColor="#2BC267" value="Đang sử dụng" position="absolute" top={115} right="15px"/>
            <Box
              component={"img"}
              src={SubTractIcon}
              alt=""
              sx={{
                position: "absolute",
                top: "18px",
                right: "15px",
                width: "40px",
                height: "29px"
              }}
            />
            <MenuAction
              onEdit={() => {
                navigate(`/bank-info/edit`, { state: { bankProp: item } });
              }}
              onDelete={() => {
                handleRemove(item.id);
              }}
              onStop={handleStop}
              style={{
                color: "#fff",
                position: "absolute",
                bottom: 15,
                right: 22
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
              bgcolor: "#E3F2FD"
            }
          }}
          onClick={handleClick}
        >
          <AddCircleOutlineIcon
            sx={{
              fontSize: 36,
              color: "#4A8DF6",
              fontWeight: "500"
            }}
          />
          Thêm tài khoản ngân hàng
        </Box>
      </Box>
    </>
  );
};

export default BankInfo;
