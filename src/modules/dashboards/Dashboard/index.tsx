import AppAnimate from "@crema/components/AppAnimate";
import AppGridContainer from "@crema/components/AppGridContainer";
import AppLoader from "@crema/components/AppLoader";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import { AnalyticsType } from "@crema/types/models/dashboards/Analytics";
import { BarChartRounded } from "@mui/icons-material";
import { Box } from "@mui/material";
import Grid from "@mui/material/Grid";
import { BsTagFill } from "react-icons/bs";
import { HiDocument } from "react-icons/hi";
import { IoPeopleCircleSharp } from "react-icons/io5";
import CartValue from "../../../@csm/components/Card/CartValue";
import HorizontalBarChart from "./Chart/BarChart";
import FoodChart from "./Chart/FoodChart";
import PaidChart from "./Chart/PaidChart";
import MyStackedBarChart from "./Chart/StackBarChart";
import CircularProgressValue from "./CircularProgressValue/CircularProgressValue";
import ContainerBox from "./ContainerBox";

const Dashboard = () => {
  //TODO: replace this with dashboard data
  const [{ apiData: analyticsData, loading }] = useGetDataApi<AnalyticsType>(
    "/dashboard/analytics"
  );

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <AppGridContainer>
            <Grid item xs={12}>
              <ContainerBox title="dashboard.salesDashboard">
                <Box display="flex" flexWrap="wrap" gap={"1.5em"}>
                  <CartValue
                    value={"$1K"}
                    icon={
                      <Box
                        width="20px"
                        height="20px"
                        borderRadius="3px"
                        display="flex"
                        alignSelf="center"
                        sx={{
                          backgroundColor: "white",
                        }}
                      >
                        <BarChartRounded
                          style={{
                            width: "20px",
                          }}
                          color="inherit"
                        />
                      </Box>
                    }
                    name="Tổng doanh số"
                    colorScheme="red"
                  />
                  <CartValue
                    value={"300"}
                    icon={
                      <HiDocument
                        style={{
                          width: "20px",
                          height: "20px",
                          alignSelf: "center",
                        }}
                        color="white"
                      />
                    }
                    name="Tổng đơn hàng"
                    colorScheme="yellow"
                  />
                  <CartValue
                    value={"5"}
                    icon={
                      <BsTagFill
                        style={{
                          width: "20px",
                          height: "20px",
                          alignSelf: "center",
                        }}
                        color="white"
                      />
                    }
                    name="Tổng số sản phẩm"
                    colorScheme="green"
                  />
                  <CartValue
                    value={"5"}
                    icon={
                      <IoPeopleCircleSharp
                        style={{
                          width: "20px",
                          height: "20px",
                          alignSelf: "center",
                        }}
                        color="white"
                      />
                    }
                    name="Tổng khách đặt"
                    colorScheme="purple"
                  />
                </Box>
                <PaidChart />
                <FoodChart />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox title="Số người tham gia đào tạo">
                <HorizontalBarChart
                  data={[
                    { name: "Chiến dịch đào tạo A", value: 400 },
                    { name: "Chiến dịch đào tạo B", value: 300 },
                    { name: "Chiến dịch đào tạo C", value: 300 },
                  ]}
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox title="Số người tham gia khảo sát">
                <HorizontalBarChart
                  data={[
                    { name: "Chiến dịch khảo sát A", value: 1 },
                    { name: "Chiến dịch khảo sát B", value: 2 },
                    { name: "Chiến dịch khảo sát C", value: 3 },
                  ]}
                  color="#F68D2B"
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox title="Số điểm đào tạo và khảo sát">
                <Box
                  flexDirection="column"
                  justifyContent="space-between"
                  display="flex"
                >
                  <CircularProgressValue
                    value={80}
                    valuePercent={80}
                    label="Điểm đào tạo"
                    color="primary"
                  />
                  <CircularProgressValue
                    value={50}
                    valuePercent={50}
                    label="Điểm khảo sát"
                    color="orange"
                  />
                </Box>
                <Box
                  flex={1}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <PaidChart />
                </Box>
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox showFilter={false} title="Độ phủ ngành hàng con">
                <MyStackedBarChart />
              </ContainerBox>
            </Grid>

            {/* <Grid item xs={12} sm={6}> */}
            {/* <StateCard data={analyticsData.revenueCards[0]} /> */}
            {/* </Grid> */}

            {/* </AppGridContainer> */}
            {/* </AppGridContainer> */}
            {/* <Grid item xs={12} lg={6}>
              <WelcomeCard data={analyticsData.welcomeCard} />

              <AppGridContainer>
                <Grid item xs={12} sm={6}>
                  <StateCard data={analyticsData.revenueCards[0]} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <StateCard data={analyticsData.revenueCards[1]} />
                </Grid>
              </AppGridContainer>
            </Grid>
            <Grid item xs={12} lg={6}>
              <SalesState
                salesState={analyticsData.salesState}
                chartData={analyticsData.salesChartData}
              />
            </Grid>
            <Grid item xs={12} md={8} xl={9}>
              <VisitorPageView data={analyticsData.visitorsPageView} />
            </Grid>
            <Grid item xs={12} md={4} xl={3}>
              <ActiveVisitors data={analyticsData.activeVisitors} />
            </Grid>

            <Grid item xs={12} md={6}>
              <TicketsSupport tickets={analyticsData.tickets} />

              <AppGridContainer>
                {analyticsData.infoWidgets.map((data, index) => (
                  <Grid item xs={12} md={4} key={"grid-" + index}>
                    <InfoWidget data={data} />
                  </Grid>
                ))}
              </AppGridContainer>
            </Grid>
            <Grid item xs={12} md={6}>
              <PageVisits pageVisits={analyticsData.pageVisits} />
            </Grid>
            <Grid item xs={12} md={9}>
              <OrderNTransaction
                transactionData={analyticsData.transactionData}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TrafficSource trafficData={analyticsData.trafficData} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TopSelling products={analyticsData.topSellingProduct} />
            </Grid> */}
          </AppGridContainer>
        </AppAnimate>
      )}
    </>
  );
};

export default Dashboard;
