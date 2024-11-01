import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import useCommonGetList from "@crema/hooks/useCommonGetList";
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

const GiftSetting = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    data: giftsData,
    handleSearch,
    page,
    total,
    loading,
    handleRemove,
    handleUpdateStatus,
  } = useCommonGetList<any, GiftTable>({
    url: "/gift-redemption",
    mapData: (item) => {
      return {
        id: item?.id,
        name: item?.products.product_name || "",
        productsId: item?.products.id || "",
        unitId: item?.unit.id || "",
        code: item?.products.product_code || "",
        numberConvert: item?.redemption_quantity || 0,
        unitConvert: item?.unit.name || "",
        pointConvert: parseInt(item?.redemption_points || "0"),
        industry: item?.products?.category?.name || "",
        subIndustry: item?.products?.subCategory?.name || "",
        status: item?.status || Status.active,
        img: item?.products?.image_url || "",
      };
    },
  });

  return (
    <AppsContainer title={messages["gifts.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={giftsData?.length}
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
            tableData={Array.isArray(giftsData) ? giftsData : []}
            isOrderAction
            handleEdit={(item) => {
              navigate(`/gifts/edit/`, { state: { giftsProp: item } });
            }}
            handleRemove={(item) => {
              handleRemove(item.id);
            }}
            handleStop={(item) => {
              handleUpdateStatus(
                {
                  id: item.id,
                  redemption_quantity: item.numberConvert,
                  redemption_points: item.pointConvert,
                  unit: {
                    id: item.unitId,
                  },
                  products: {
                    id: item.productsId,
                  },
                },
                mapStatus[item.status].oposite
              );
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
                      src={info.row.original.img}
                      alt={info.getValue()}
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
            page.value = value;
          }}
        />
      </Hidden>
    </AppsContainer>
  );
};

export default GiftSetting;
