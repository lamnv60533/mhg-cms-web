import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleDelete,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { RankingClassifyTable } from "@csm/types/Ranking";
import { Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import { useRankingClassify } from "../../../hooks/ranking/useRankingClassify";
import { stringToNumber } from "../../../utils/helper";

const RankingClassify = () => {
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
  } = useRankingClassify({
    permittedRole: [RoutePermittedRoleWrite.RankingClassify]
  });

  return (
    <AppsContainer title={messages["sidebar.rankingClassification"] as string}>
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
              onClick={() => navigate("/ranking-classify/add")}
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
            tableName="ranking"
            tableData={Array.isArray(data) ? data : []}
            isOrderAction
            permittedRole={[RoutePermittedRoleWrite.RankingClassify]}
            permittedDeleteRole={RoutePermittedRoleDelete.RankingClassify}
            showRemove
            handleEdit={(item: RankingClassifyTable) => {
              navigate(`/ranking-classify/edit/`, {
                state: { rankingClassifyProp: item }
              });
            }}
            handleRemove={(item: RankingClassifyTable) => {
              handleRemove(item.id);
            }}
            handleStop={(item: RankingClassifyTable) => {
              handleUpdateStatus(
                {
                  ...item,
                  revenue_from: stringToNumber(item.revenueFrom),
                  revenue_to: stringToNumber(item.revenueTo),
                  descriptions: item.desc,
                  point_multiplier: stringToNumber(item.point_multiplier),
                  discount: stringToNumber(item.discount),
                  up_ranked_point: stringToNumber(item.up_ranked_point)
                },
                mapStatus[item.status].oposite
              );
            }}
            defaultValue={{
              name: "",
              desc: "",
              revenueFrom: "",
              revenueTo: "",
              discount: "",
              point_multiplier: "",
              up_ranked_point: "",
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
              revenueFrom: {
                cell: (info) => {
                  return <span>{`>=${info.getValue()}`}</span>;
                }
              },
              revenueTo: {
                cell: (info) => {
                  return <span>{`<${info.getValue()}`}</span>;
                }
              },
              discount: {
                cell: (info) => {
                  return <span>{`${info.getValue()}%`}</span>;
                }
              },
              status: {
                cell: (info) => {
                  const value = mapStatus[info.getValue() as Status];
                  return (
                    <BadgeCustom color={value?.color} value={value?.text} />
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

export default RankingClassify;
