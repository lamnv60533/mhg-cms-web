import AppLoader from "@crema/components/AppLoader";
import { Fonts, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import MenuAction from "@csm/components/MenuAction";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { BankData, BankInfoRequest } from "@csm/types/BankSetting";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import BgBank from "/src/assets/bank/bg-bank.jpeg";
import ChipIcon from "/src/assets/icon/chip.svg";
import SubTractIcon from "/src/assets/icon/subtract.svg";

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
        bank: item?.bank || "",
        accountNumber: item?.account_number || "",
        accountName: item?.account_name || "",
        status: item?.status || "",
        note: item?.descriptions || "",
        name: item?.name || "",
        descriptions: item?.descriptions || ""
      };
    },
    permittedRole: [RoutePermittedRoleWrite.Bank]
  });

  const handleClick = () => {
    navigate("/bank-info/create");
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
            width={{
              xs: "100%",
              sm: "calc(50% - 24px)",
              md: "382px"
            }}
            minHeight={"218px"}
            padding={"25px 27px"}
            borderRadius={1}
            sx={{
              backgroundImage: `url(${BgBank})`,
              backgroundSize: "cover",
              backgroundPosition: "top left",
              "::before": {
                content: '""',
                position: "absolute",
                top: 66,
                right: 27,
                width: 40,
                height: 40,
                backgroundImage: `url(${ChipIcon})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat"
              },
              "::after": {
                content: '""',
                position: "absolute",
                top: 18,
                right: 15,
                width: 40,
                height: 29,
                backgroundImage: `url(${SubTractIcon})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat"
              }
            }}
          >
            <Typography
              sx={{
                color: "#fff",
                fontSize: 15,
                fontWeight: Fonts.BOLD,
                textTransform: "uppercase",
                paddingRight: "24px",
                wordWrap: "break-word",
                minHeight: "90px"
              }}
            >
              {item.bank}
            </Typography>
            <Box
              display={"flex"}
              gap={"3px"}
              justifyContent={"space-between"}
              flexWrap={"wrap"}
              alignItems={"center"}
              mb={"18px"}
            >
              <Typography
                sx={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: Fonts.REGULAR
                }}
              >
                {item.accountNumber}
              </Typography>
              <Box
                sx={{
                  whiteSpace: "nowrap",
                  color: "white",
                  backgroundColor: `${mapStatus[item.status].color}`,
                  padding: "8px 12px",
                  borderRadius: "30px",
                  fontSize: 14,
                  fontWeight: Fonts.MEDIUM,
                  display: "inline-block"
                }}
              >
                {mapStatus[item.status].text}
              </Box>
            </Box>
            <Box>
              <Typography
                sx={{
                  color: "#fff",
                  fontSize: 15,
                  textTransform: "uppercase",
                  fontWeight: Fonts.MEDIUM
                }}
              >
                {item.accountName}
              </Typography>
            </Box>
            <MenuAction
              status={item.status as Status}
              onEdit={() => {
                navigate(`/bank-info/edit`, { state: { bankProp: item } });
              }}
              onDelete={() => {
                handleRemove(item.id);
              }}
              onStop={() =>
                handleUpdateStatus(
                  {
                    ...item,
                    account_name: item.accountName,
                    account_number: item.accountNumber,
                    logo_url: "",
                    status: mapStatus[item.status].oposite as Status
                  },
                  mapStatus[item.status].oposite as Status
                )
              }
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
          {<IntlMessages id="settings.bank.createNew" />}
        </Box>
      </Box>
    </>
  );
};

export default BankInfo;
