import AppsContainer from "@crema/components/AppsContainer"
import AppsContent from "@crema/components/AppsContainer/AppsContent"
import AppsHeader from "@crema/components/AppsContainer/AppsHeader"
import AppSearchBar from "@crema/components/AppSearchBar"
import AppsPagination from "@crema/components/AppsPagination"
import { useGetDataApi } from "@crema/hooks/APIHooks"
import { RecentOrdersType } from "@crema/types/models/ecommerce/EcommerceApp"
import { Box, Hidden } from "@mui/material"
import { useEffect, useMemo, useState } from "react"
import { useIntl } from "react-intl"
import IndustryTable from "../components/IndustryTable"

type IndustryType = {
  count: number
  data: RecentOrdersType[]
}

const IndustryPage = () => {
  const { messages } = useIntl()
  const [{ apiData }, { setQueryParams }] = useGetDataApi<IndustryType>(
    "/api/ecommerce/orders",
    {
      count: 0,
      data: [],
    } as IndustryType,
    {},
    false
  )
  const [page, setPage] = useState(0)
  const [search, setSearchQuery] = useState("")

  const industryData = useMemo(() => {
    if (!apiData || !apiData.data) return []
    return apiData.data.map((item) => ({
      id: item.id, // Order ID
      levelName: item.customer, // Level Name
      levelCategory: item.date, // Level Category (assumed)
      levelCode: item.paymentType, // Level Code
      levelValue: item.price, // Level Value
      parentLevel: item.product, // Parent Level (assumed)
      notes: item.status, // Notes
    }))
  }, [apiData])

  const onPageChange = (event: any, value: number) => {
    setPage(value)
  }
  useEffect(() => {
    setQueryParams({ search, page })
  }, [search, page])

  const onSearchOrder = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setPage(0)
  }

  return (
    <AppsContainer title={"Phân cấp ngành hàng"} fullView>
      <AppsHeader>
        <Box
          display="flex"
          flexDirection="row"
          alignItems="center"
          width={1}
          justifyContent="space-between"
        >
          <AppSearchBar
            iconPosition="right"
            overlap={false}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
              onSearchOrder(event)
            }
            placeholder={messages["common.searchHere"] as string}
          />
          <Box display="flex" flexDirection="row" alignItems="center">
            <Hidden smDown>
              <AppsPagination
                rowsPerPage={10}
                count={apiData?.count}
                page={page}
                onPageChange={onPageChange}
              />
            </Hidden>
          </Box>
        </Box>
      </AppsHeader>

      <AppsContent
        sx={{
          paddingTop: 10,
          paddingBottom: 10,
        }}
      >
        <IndustryTable orderData={industryData || []} />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={apiData?.count}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </AppsContainer>
  )
}

export default IndustryPage
