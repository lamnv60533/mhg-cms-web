import AppAnimate from "@crema/components/AppAnimate";
import AppCard from "@crema/components/AppCard";
import AppGridContainer from "@crema/components/AppGridContainer";
import AppLoader from "@crema/components/AppLoader";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import { AnalyticsType } from "@crema/types/models/dashboards/Analytics";
import { BarChartRounded } from "@mui/icons-material";
import { Box } from "@mui/material";
import Grid from "@mui/material/Grid";
import { BsTagFill } from "react-icons/bs";
import { HiDocument } from "react-icons/hi";
import { IoPeopleCircleSharp } from "react-icons/io5";
import ButtonSquare from "../../../@csm/components/Button/ButtonSquare";
import CartValue from "../../../@csm/components/Card/CartValue";
import SelectionDropdown from "../../../@csm/components/Selection/SelectionDropdown";
import FoodChart from "./Chart/FoodChart";
import PaidChart from "./Chart/PaidChart";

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
            <Grid item xs>
              <AppCard
                sxStyle={{
                  height: 1,
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Box display="flex" justifyContent="space-between">
                  <Box
                    sx={{
                      fontSize: 20,
                      fontWeight: Fonts.BOLD,
                      mb: { xs: 4, md: 6 },
                    }}
                  >
                    <IntlMessages id="dashboard.salesDashboard" />
                  </Box>
                  <Box display="flex" gap={3}>
                    <SelectionDropdown
                      options={[
                        { value: 1, label: "Ngày hôm nay" },
                        { value: 2, label: "Tháng" },
                        { value: 3, label: "Năm" },
                      ]}
                      selectedItem={1}
                      onChangeSelectValue={() => {}}
                    />
                    <ButtonSquare>Xem báo cáo</ButtonSquare>
                  </Box>
                </Box>

                <Box display="flex" flexWrap="wrap" paddingY="30px">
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
                </Box>
              </AppCard>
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
