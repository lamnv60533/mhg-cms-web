import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppsPagination from "@crema/components/AppsPagination"
import AppTableContainer from "@crema/components/AppTableContainer"
import BadgeCustom from "@csm/components/Badge/BadgeCustom"
import ButtonRound from "@csm/components/Button/ButtonRound"
import CardTableHeader from "@csm/components/CardHeaderWithSearch"
import MenuAction from "@csm/components/MenuAction"
import CoreTable from "@csm/components/Table/CoreTable"
import { Hidden, Link, Typography } from "@mui/material"
import { BsPlusLg } from "react-icons/bs"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"

const SurveyType = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()

  const surveyData = [
    {
      tool:"",
      name: "Đánh giá sản phẩm",
      description: "Mô tả 1",
      status: "Đang hoạt động",
      note: "",
      date: "01/01/2024",
    },
  ]
  return (
    <AppsContainer title={messages["survey.type.title"] as string}>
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
          <CoreTable
            tableName="survey"
            tableData={surveyData}
            defaultValue={{
              tool:"",
              name: "",
              description: "",
              status: "",
              note: "",
              date: "",
            }}
            customColumns={{
              tool:{
                cell: (_) => (
                  <MenuAction
                    style={undefined}
                    onEdit={function (): void {
                      throw new Error("Function not implemented.");
                    }}
                    onDelete={function (): void {
                      throw new Error("Function not implemented.");
                    }}
                    onStop={function (): void {
                      throw new Error("Function not implemented.");
                    }}
                  />
                )
              },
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
                  return (
                    <BadgeCustom color={"#0A8A30"} value={info.getValue()} />
                  )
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
            throw new Error("Function not implemented.")
          }}
        />
      </Hidden>
    </AppsContainer>
  )
}

export default SurveyType
