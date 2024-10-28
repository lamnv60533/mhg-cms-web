import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { GiftTable } from "@csm/types/points/PointGift";
import { Avatar, Box, Hidden, Link, Typography } from "@mui/material";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import { useSurveyType } from "../../../hooks/survey/useSurveyType";

const GiftSetting = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    loading,
    page,
    data,
    total,
    handleSearch,
    handleRemove,
    handleUpdateStatus,
  } = useSurveyType();

  const dataTemp: GiftTable[] = [
    {
      name: "Sản phẩm 1",
      code: "SP001",
      numberConvert: 1,
      unitConvert: "Gói",
      pointConvert: 100,
      industry: "Đồ ăn nhanh",
      subIndustry: "Bánh mì",
      status: Status.active,
    },
  ];

  return (
    <AppsContainer title={messages["gifts.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            throw new Error("Function not implemented.");
            page.value = value;
          }}
          listLength={dataTemp?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonRound onClick={() => navigate("/gifts/create")}>
              <BsPlusLg
                style={{
                  marginRight: 5,
                  marginTop: 3,
                }}
              />
              <Typography lineHeight={1}>
                {messages["common.addNew"] as string}
              </Typography>
            </ButtonRound>
          }
        />
      </AppsHeader>
      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <AppTableContainer>
          <CoreTable
            loading={loading}
            tableName="gifts"
            tableData={Array.isArray(dataTemp) ? dataTemp : []}
            isOrderAction
            handleEdit={(item) => {
              navigate(`/gifts/edit/`, { state: { giftsProp: item } });
            }}
            handleRemove={(item) => {
              throw new Error("Function not implemented.");
              handleRemove(item.id);
            }}
            handleStop={(item) => {
              throw new Error("Function not implemented.");
              handleUpdateStatus(item.id, mapStatus[item.status].oposite);
            }}
            defaultValue={{
              name: "",
              code: "",
              numberConvert: 0,
              unitConvert: "",
              pointConvert: 0,
              industry: "",
              subIndustry: "",
              status: Status.active,
            }}
            customColumns={{
              name: {
                cell: (info) => (
                  <Box
                    display="flex"
                    alignItems="center"
                    sx={{
                      cursor: "pointer",
                    }}
                    maxHeight={"100%"}
                    width={"fit-content"}
                  >
                    <Avatar
                      src="https://example.com/non-existing-image.jpg"
                      alt="Profile Image"
                      sx={{ width: 40, height: 40, objectFit: "cover", mr: 2 }}
                    />
                    <Link
                      sx={{
                        textDecoration: "none",
                      }}
                    >
                      {info.getValue()}
                    </Link>
                  </Box>
                ),
              },
              status: {
                cell: (info) => {
                  const value = mapStatus[info.getValue() as Status];
                  return (
                    <BadgeCustom color={value?.color} value={value?.text} />
                  );
                },
              },
            }}
          />
        </AppTableContainer>
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={1}
          page={0}
          onPageChange={(event: any, value: number) => {
            throw new Error("Function not implemented.");
          }}
        />
      </Hidden>
    </AppsContainer>
  );
};

export default GiftSetting;
