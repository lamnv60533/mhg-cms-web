import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleDelete,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { getFormattedDate } from "@crema/helpers/DateHelper";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import { subCategories } from "@crema/hooks/useInit";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { PointsTable, PointsTableRequest } from "@csm/types/points/PointGift";
import { Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const PointsSetting = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    data: pointsData,
    handleSearch,
    page,
    total,
    loading,
    rawData,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<PointsTableRequest, PointsTable>({
    url: "/points-master",
    mapData: (item) => {
      return {
        id: item?.id || "",
        title: item?.title || "",
        present: item?.descriptions || "",
        dateFrom: item?.start_date || "",
        dateTo: item?.end_date || "",
        subIndustry: item?.sub_category?.[0]?.id || "",
        money: parseFloat(item?.price).formatWithCommas() || "",
        point: parseFloat(item?.point_amount).formatWithCommas() || "",
        status: item?.status || Status.active,
        method: item?.accumulation_method || "",
        min_order_amount: item?.min_order_amount
          ? parseFloat(item?.min_order_amount ?? "").formatWithCommas()
          : "",
        ranking_id: item?.ranking_id || "",
        ranking: item?.ranking?.name || "",
        product_category: item?.product_properties || [],
        location: item?.location || []
      };
    },
    permittedRole: [RoutePermittedRoleWrite.PointsMaster]
  });

  return (
    <AppsContainer title={messages["points.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={pointsData?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonAdd
              permittedRole={RoutePermittedRoleWrite.PointsMaster}
              onClick={() => navigate("/points/create")}
            />
          }
        />
      </AppsHeader>
      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <AppTableContainer>
          <CoreTable
            loading={loading}
            permittedRole={RoutePermittedRoleWrite.PointsMaster}
            permittedDeleteRole={RoutePermittedRoleDelete.PointsMaster}
            showRemove
            tableName="points"
            tableData={Array.isArray(pointsData) ? pointsData : []}
            isOrderAction
            handleEdit={(item) => {
              navigate(`/points/edit`, { state: { pointsProp: item } });
            }}
            handleRemove={(item) => {
              handleRemove(item.id);
            }}
            handleStop={(item, index) => {
              handleUpdateStatus(
                rawData[index],
                mapStatus[item.status].oposite
              );
            }}
            defaultValue={{
              title: "",
              present: "",
              dateFrom: "",
              dateTo: "",
              subIndustry: "",
              ranking: "",
              money: "",
              point: "",
              status: Status.active
            }}
            customColumns={{
              name: {
                cell: (info) => (
                  <Link
                    sx={{
                      textDecoration: "none"
                    }}
                  >
                    {info.getValue()}
                  </Link>
                )
              },
              status: {
                cell: (info) => {
                  const value = mapStatus[info.getValue() as Status];
                  return (
                    <BadgeCustom color={value?.color} value={value?.text} />
                  );
                }
              },
              dateFrom: {
                cell: (info) =>
                  getFormattedDate(String(info.getValue()), "DD/MM/YYYY")
              },
              dateTo: {
                cell: (info) =>
                  getFormattedDate(String(info.getValue()), "DD/MM/YYYY")
              },
              subIndustry: {
                cell: (info) => {
                  return (
                    subCategories.value.find(
                      (item) => item.id === info.getValue()
                    )?.name || ""
                  );
                }
              }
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

export default PointsSetting;
