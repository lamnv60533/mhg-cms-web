import AppLoader from "@crema/components/AppLoader"
import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppsPagination from "@crema/components/AppsPagination"
import AppTableContainer from "@crema/components/AppTableContainer"
import ButtonRound from "@csm/components/Button/ButtonRound"
import CardTableHeader from "@csm/components/CardHeaderWithSearch"
import CoreTable from "@csm/components/Table/CoreTable"
import { SurveyTable } from "@csm/types/survey/SurveyType"
import { Hidden, Link, Stack, Typography } from "@mui/material"
import { BsPlusLg } from "react-icons/bs"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"
import { useSurveyType } from "../../../hooks/survey/useSurveyType"
import { getStatus } from "../../../utils/helper"

const SurveyType = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()
  const { loading, page, surveyType, total, handleRemove, handleStop } =
    useSurveyType()

  return (
    <AppsContainer title={messages["survey.type.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={function (e: string): void {
            throw new Error("Function not implemented.")
          }}
          onPageChange={(_, value: number) => {
            page.value = value
          }}
          listLength={surveyType?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonRound onClick={() => navigate("/survey-type/create")}>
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
              tableData={Array.isArray(surveyType) ? surveyType : []}
              isOrderAction
              handleEdit={(item: SurveyTable) => {
                navigate(`/survey-type/edit/`, { state: { surveyProp: item } })
              }}
              handleRemove={(item: SurveyTable) => {
                handleRemove(item.id)
              }}
              handleStop={(item: SurveyTable) => {
                handleStop(item)
              }}
              defaultValue={{
                name: "",
                describe: "",
                status: "",
                note: "",
                date: "",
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
                  cell: (info) => (
                    <Stack
                      alignItems="center"
                      justifyContent="center"
                      sx={{
                        borderRadius: "10px",
                        width: "140px",
                        height: "40px",
                        backgroundColor: info.getValue()
                          ? "var(--bg-color)"
                          : "var(--bg-color2)",
                        color: info.getValue()
                          ? "var(--text-color)"
                          : "var(--text-color2)",
                      }}
                    >
                      {getStatus(info.getValue())}
                    </Stack>
                  ),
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
            throw new Error("Function not implemented.")
          }}
        />
      </Hidden>
    </AppsContainer>
  )
}

export default SurveyType
