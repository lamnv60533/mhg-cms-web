import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { SurveyTable } from "@csm/types/survey/SurveyType";
import { Hidden, Link, Typography } from "@mui/material";
import dayjs from "dayjs";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import { useSurveyInfo } from "../../../hooks/survey/useSurveyInfo";

const SurveyInfo = () => {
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
  } = useSurveyInfo({
    permittedRole: [RoutePermittedRoleWrite.Surveys]
  });

  return (
    <AppsContainer title={messages["survey.info.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={data.length}
          totalProducts={total}
          page={page.value}
          trailingButton={
            <ButtonRound onClick={() => navigate("/survey-info/create")}>
              <BsPlusLg
                style={{
                  marginRight: 5,
                  marginTop: 3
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
          paddingBottom: 2.5
        }}
      >
        <AppTableContainer>
          <CoreTable
            loading={loading}
            tableName="survey"
            tableData={data}
            isOrderAction
            defaultValue={{
              name: "",
              describe: "",
              status: Status.active,
              note: "",
              created_at: ""
            }}
            handleEdit={(item) => {
              navigate(`/survey-info/edit/`, { state: { surveyProp: item } });
            }}
            handleRemove={(item: SurveyTable) => {
              handleRemove(item.id);
            }}
            handleStop={(item: SurveyTable) => {
              handleUpdateStatus(
                {
                  ...item,
                  questionIds: item.question_ids,
                  question_ids: undefined,
                  kind_survey: { id: item.typeSurvey },
                  typeSurvey: undefined
                },
                mapStatus[item.status].oposite
              );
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

export default SurveyInfo;
