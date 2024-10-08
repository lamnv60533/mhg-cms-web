import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppsPagination from "@crema/components/AppsPagination"
import AppTableContainer from "@crema/components/AppTableContainer"
import { IndustryTableType } from "@crema/types/models/setting/Industry"
import CardTableHeader from "@csm/components/CardHeaderWithSearch"
import CoreTable from "@csm/components/Table/CoreTable"
import { Hidden, Link } from "@mui/material"
import { useState } from "react"
import { useIntl } from "react-intl"

const IndustryPage = () => {
  const { messages } = useIntl()
  const [page, setPage] = useState(0)
  const [viewType, setViewType] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const industryData: IndustryTableType[] = [
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
    {
      name: "Ngành hàng",
      level: "1",
      code: "Category001",
      value: "Đồ ăn nhanh",
      parent: "",
      note: "",
    },
  ]

  const handleSearch = (e: string) => {
    setSearchQuery(e)
    // Implement your search logic here
  }

  const handlePageChange = (event: any, value: number) => {
    console.log(value)
    setPage(value + 1)
  }

  const handleViewTypeChange = (data: string) => {
    setViewType(data)
    // Implement your view type change logic here
  }

  return (
    <AppsContainer title={messages["settings.industry.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={handlePageChange}
          viewType={viewType}
          listLength={10}
          totalProducts={industryData.length}
          page={page}
          setViewType={handleViewTypeChange}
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
            tableName="industry"
            tableData={industryData}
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
            }}
            defaultValue={{
              name: "",
              level: "",
              code: "",
              value: "",
              parent: "",
              note: "",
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

export default IndustryPage
