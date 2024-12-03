import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleDelete,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { CharterTableType } from "@csm/types/Ranking";
import { RankingRuleRespond, RankingRuleTable } from "@csm/types/RankingRule";
import { Box, Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const RankingCharter = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    loading,
    page,
    data,
    total,
    handleSearch,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<RankingRuleRespond, RankingRuleTable>({
    url: "/ranking-rule",
    mapData: (item) => {
      return {
        id: item?.id || "",
        name: item?.name || "",
        desc: item?.description || "",
        month: item?.duration_in_months || 0,
        status: item?.status
      };
    },
    permittedRole: [RoutePermittedRoleWrite.RankingClassify]
  });

  return (
    <AppsContainer title={messages["sidebar.rankingCharterSetting"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={data?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonAdd
              permittedRole={[RoutePermittedRoleWrite.RankingClassify]}
              onClick={() => navigate("/charter/add")}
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
            tableName="charter"
            tableData={Array.isArray(data) ? data : []}
            isOrderAction
            permittedRole={[RoutePermittedRoleWrite.RankingClassify]}
            permittedDeleteRole={RoutePermittedRoleDelete.RankingClassify}
            showRemove
            handleEdit={(item: CharterTableType) => {
              navigate(`/charter/edit/`, {
                state: { charterProp: item }
              });
            }}
            handleRemove={(item: CharterTableType) => {
              handleRemove(item.id);
            }}
            handleStop={(item: CharterTableType) => {
              handleUpdateStatus({ ...item }, mapStatus[item.status].oposite);
            }}
            defaultValue={{
              name: "",
              desc: "",
              month: "",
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
              desc: {
                cell: (info) => {
                  return (
                    <Box
                      id="joditEditor"
                      dangerouslySetInnerHTML={{ __html: info.getValue() }} // Rendering HTML
                    />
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

export default RankingCharter;
