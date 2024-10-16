import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppsPagination from "@crema/components/AppsPagination"
import AppTableContainer from "@crema/components/AppTableContainer"
import { adminStatus } from "@crema/constants/AppEnums"
import ButtonRound from "@csm/components/Button/ButtonRound"
import CardTableHeader from "@csm/components/CardHeaderWithSearch"
import CoreTable from "@csm/components/Table/CoreTable"
import { Hidden, Link, Stack, Typography } from "@mui/material"
import { BsPlusLg } from "react-icons/bs"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"
import { getStatus } from "../../../utils/helper"

const SurveyInfo = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()

  const surveyData = [
    {
      name: "Đánh giá sản phẩm",
      description: "Mô tả 1",
      status: "active",
      note: "",
      date: "01/01/2024",
    },
  ]
  return (
    <AppsContainer title={messages["survey.info.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={function (e: string): void {
            throw new Error("Function not implemented.")
          }}
          onPageChange={function (event: any, value: number): void {
            throw new Error("Function not implemented.")
          }}
          listLength={surveyData.length}
          totalProducts={1}
          page={0}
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
          <CoreTable
            tableName="survey"
            tableData={surveyData}
            isOrderAction
            defaultValue={{
              name: "",
              description: "",
              status: "",
              note: "",
              date: "",
            }}
            handleEdit={(item) => {
              navigate(`/survey-info/edit/`, { state: { surveyProp: item } })
            }}
            handleRemove={(item) => {
              throw new Error("Function not implemented.")
            }}
            handleStop={(item) => {
              throw new Error("Function not implemented.")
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
                      backgroundColor:
                        getStatus(info.getValue()) === adminStatus.running
                          ? "var(--bg-color)"
                          : "var(--bg-color2)",
                      color:
                        getStatus(info.getValue()) === adminStatus.running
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

export default SurveyInfo
