import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { SurveyTable } from "@csm/types/survey/SurveyType";
import { Hidden, Link } from "@mui/material";
import dayjs from "dayjs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import { useSurveyType } from "../../../hooks/survey/useSurveyType";

const SurveyType = () => {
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
  } = useSurveyType({
    permittedRole: [RoutePermittedRoleWrite.KindSurvey]
  });

  return (
    <AppsContainer title={messages["survey.type.title"] as string}>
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
              permittedRole={[RoutePermittedRoleWrite.KindSurvey]}
              onClick={() => navigate("/survey-type/create")}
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
            tableName="survey"
            tableData={Array.isArray(data) ? data : []}
            isOrderAction
            permittedRole={[RoutePermittedRoleWrite.KindSurvey]}
            permittedDeleteRole={RoutePermittedRoleDelete.KindSurvey}
            showRemove
            handleEdit={(item: SurveyTable) => {
              navigate(`/survey-type/edit/`, { state: { surveyProp: item } });
            }}
            handleRemove={(item: SurveyTable) => {
              handleRemove(item.id);
            }}
            handleStop={(item: SurveyTable) => {
              handleUpdateStatus(item, mapStatus[item.status].oposite);
            }}
            defaultValue={{
              name: "",
              describe: "",
              status: Status.active,
              note: "",
              created_at: ""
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
              created_at: {
                cell: (info) => {
                  return dayjs(info.getValue()).format("DD/MM/YYYY");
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

export default SurveyType;
