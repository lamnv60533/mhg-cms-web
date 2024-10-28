import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppsPagination from "@crema/components/AppsPagination"
import AppTableContainer from "@crema/components/AppTableContainer"
import BadgeCustom from "@csm/components/Badge/BadgeCustom"
import ButtonRound from "@csm/components/Button/ButtonRound"
import CardTableHeader from "@csm/components/CardHeaderWithSearch"
import CoreTable from "@csm/components/Table/CoreTable"
import { mapStatus, Status } from "@csm/constants/AppEnums"
import { PointsTable } from "@csm/types/points/PointGift"
import { Hidden, Link, Typography } from "@mui/material"
import { BsPlusLg } from "react-icons/bs"
import { useIntl } from "react-intl"
import { useNavigate } from "react-router-dom"
import { useSurveyType } from "../../../hooks/survey/useSurveyType"

const PointsSetting = () => {
  const { messages } = useIntl()
  const navigate = useNavigate()
  const {
    loading,
    page,
    data,
    total,
    handleSearch,
    handleRemove,
    handleUpdateStatus,
  } = useSurveyType()

  const dataTemp: PointsTable[] = [
    {
      title: "Điểm cho Gà vũ trụ",
      present: "Diễn giải",
      dateFrom: "01/02/2021",
      dateTo: "01/01/2022",
      subIndustry: "Bánh mì",
      money: "10,000",
      point: "100",
      status: Status.active,
    },
  ]

  return (
    <AppsContainer title={messages["points.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            throw new Error("Function not implemented.")
            page.value = value
          }}
          listLength={dataTemp?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonRound onClick={() => navigate("/points/create")}>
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
            tableName="points"
            tableData={Array.isArray(dataTemp) ? dataTemp : []}
            isOrderAction
            handleEdit={(item) => {
              navigate(`/points/edit`, { state: { pointsProp: item } })
            }}
            handleRemove={(item) => {
              throw new Error("Function not implemented.")
              handleRemove(item.id)
            }}
            handleStop={(item) => {
              throw new Error("Function not implemented.")
              handleUpdateStatus(item.id, mapStatus[item.status].oposite)
            }}
            defaultValue={{
              title: "",
              present: "",
              dateFrom: "",
              dateTo: "",
              subIndustry: "",
              money: "",
              point: "",
              status: Status.active,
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
                  const value = mapStatus[info.getValue() as Status]
                  return (
                    <BadgeCustom color={value?.color} value={value?.text} />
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

export default PointsSetting
