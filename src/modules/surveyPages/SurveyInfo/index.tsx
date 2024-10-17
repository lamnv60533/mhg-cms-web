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
import { Hidden, Link, Typography } from "@mui/material";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import { useSurveyInfo } from "../../../hooks/useSurveyInfo";
import AppLoader from "@crema/components/AppLoader";

const SurveyInfo = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();

  const { loading, page, surveyInfo, total, handleRemove, handleStop } =
    useSurveyInfo()

  return (
    <AppsContainer title={messages["survey.info.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={function (e: string): void {
            throw new Error("Function not implemented.");
          }}
          onPageChange={(_, value: number) => {
            page.value = value
          }}
          listLength={surveyInfo.length}
          totalProducts={total}
          page={page.value}
          trailingButton={
            <ButtonRound onClick={() => navigate("/survey-info/create")}>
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
          {loading ? (
            <AppLoader />
          ) : (
            <CoreTable
              tableName="survey"
              tableData={surveyInfo}
              isOrderAction
              defaultValue={{
                name: "",
                describe: "",
                status: "",
                note: "",
                date: "",
              }}
              handleEdit={(item) => {
                navigate(`/survey-info/edit/`, { state: { surveyProp: item } })
              }}
              handleRemove={(item) => {
                handleRemove(item.id)
              }}
              handleStop={(item) => {
                handleStop(item)
              }}
              customColumns={{
                name: {
                  cell: (info) => (
                    <Link
                      sx={{
                        textDecoration: "none",
                      }}
                    >
                      {info.getValue()}
                    </Link>
                  ),
                },
                status: {
                  cell: (info) => {
                    const value = mapStatus[info.getValue() as Status];
                    return <BadgeCustom color={value.color} value={value.text} />;
                  },
                },
              }}
            />
          )}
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
