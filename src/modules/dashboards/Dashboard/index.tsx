import AppAnimate from "@crema/components/AppAnimate";
import AppGridContainer from "@crema/components/AppGridContainer";
import AppLoader from "@crema/components/AppLoader";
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
import React from "react";
import ComposedBarLineChart from "./Chart/ComposedBarLineChart";
import ComposedStackBarLineChart from "./Chart/ComposedStackBarLineChart";

const Dashboard = () => {
  const loading = false;
  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <AppGridContainer>
            <Grid item xs={12}>
              <ContainerBox title="dashboard.salesDashboard">
                <Box
                  display="flex"
                  flexWrap="wrap"
                  justifyContent="center"
                  gap={"1.5em"}
                >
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
                          backgroundColor: "white"
                        }}
                      >
                        <BarChartRounded
                          style={{
                            width: "20px"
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
                          alignSelf: "center"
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
                          alignSelf: "center"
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
                          alignSelf: "center"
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
                    { name: "Chiến dịch đào tạo C", value: 300 }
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
                    { name: "Chiến dịch khảo sát C", value: 3 }
                  ]}
                  color="#F68D2B"
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox title="Số điểm đào tạo và khảo sát" height="100%">
                <Box
                  flexDirection="column"
                  justifyContent="space-around"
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
              <ContainerBox showFilter={false} title="Độ phủ Thương hiệu">
                <MyStackedBarChart />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox
                title="Tần suất mua hàng"
                filterData={[
                  { value: 1, label: "Sản phẩm" },
                  { value: 2, label: "Khách hàng" },
                  { value: 3, label: "Địa lí" }
                ]}
              >
                <ComposedBarLineChart
                  data={[
                    {
                      week: "1",
                      barValue: 200,
                      barValue1: 500,
                      barValue2: 50,
                      lineValue: 100
                    },
                    {
                      week: "2",
                      barValue: 250,
                      barValue1: 250,
                      barValue2: 150,
                      lineValue: 200
                    },
                    {
                      week: "3",
                      barValue: 500,
                      barValue1: 300,
                      barValue2: 200,
                      lineValue: 400
                    },
                    {
                      week: "4",
                      barValue: 100,
                      barValue1: 400,
                      barValue2: 300,
                      lineValue: 50
                    }
                  ]}
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox
                title="Biểu đồ doanh số khách hàng trọn đời"
                filterData={[
                  { value: 1, label: "Sản phẩm" },
                  { value: 2, label: "Khách hàng" },
                  { value: 3, label: "Địa lí" }
                ]}
              >
                <ComposedBarLineChart
                  data={[
                    {
                      week: "1",
                      barValue: 200,
                      barValue1: 500,
                      barValue2: 50,
                      lineValue: 100
                    },
                    {
                      week: "2",
                      barValue: 250,
                      barValue1: 250,
                      barValue2: 150,
                      lineValue: 200
                    },
                    {
                      week: "3",
                      barValue: 500,
                      barValue1: 300,
                      barValue2: 200,
                      lineValue: 400
                    },
                    {
                      week: "4",
                      barValue: 100,
                      barValue1: 400,
                      barValue2: 300,
                      lineValue: 50
                    }
                  ]}
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox
                title="Biểu đồ phân khúc khách hàng trung thành"
                filterData={[
                  { value: 1, label: "Sản phẩm" },
                  { value: 2, label: "Khách hàng" },
                  { value: 3, label: "Địa lí" }
                ]}
              >
                <ComposedStackBarLineChart
                  data={[
                    {
                      time: "1",
                      newCustomer: 200,
                      oldCustomer: 500,
                      newLeavePercent: 10,
                      oldLeavePercent: 20,
                      trend: 10
                    },
                    {
                      time: "2",
                      newCustomer: 300,
                      oldCustomer: 400,
                      newLeavePercent: 20,
                      oldLeavePercent: 0,
                      trend: 100
                    },
                    {
                      time: "3",
                      newCustomer: 400,
                      oldCustomer: 300,
                      newLeavePercent: 15,
                      oldLeavePercent: 1,
                      trend: 50
                    },
                    {
                      time: "4",
                      newCustomer: 500,
                      oldCustomer: 200,
                      newLeavePercent: 10,
                      oldLeavePercent: 5,
                      trend: 150
                    }
                  ]}
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox
                title="Biểu đồ ROI từ chương trình Marketing"
                filterData={[
                  { value: 1, label: "Sản phẩm" },
                  { value: 2, label: "Khách hàng" },
                  { value: 3, label: "Địa lí" }
                ]}
              >
                <ComposedBarLineChart
                  data={[
                    {
                      week: "1",
                      barValue: 200,
                      barValue1: 500,
                      barValue2: 50,
                      lineValue: 100
                    },
                    {
                      week: "2",
                      barValue: 250,
                      barValue1: 250,
                      barValue2: 150,
                      lineValue: 200
                    },
                    {
                      week: "3",
                      barValue: 500,
                      barValue1: 300,
                      barValue2: 200,
                      lineValue: 400
                    },
                    {
                      week: "4",
                      barValue: 100,
                      barValue1: 400,
                      barValue2: 300,
                      lineValue: 50
                    }
                  ]}
                />
              </ContainerBox>
            </Grid>
            <Grid item xs={12} lg={6}>
              <ContainerBox
                title="Biểu đồ chi phí chuyển đổi khách hàng mới"
                filterData={[
                  { value: 1, label: "Sản phẩm" },
                  { value: 2, label: "Khách hàng" },
                  { value: 3, label: "Địa lí" }
                ]}
              >
                <ComposedBarLineChart
                  data={[
                    {
                      week: "1",
                      barValue: 200,
                      barValue1: 500,
                      barValue2: 50,
                      lineValue: 100
                    },
                    {
                      week: "2",
                      barValue: 250,
                      barValue1: 250,
                      barValue2: 150,
                      lineValue: 200
                    },
                    {
                      week: "3",
                      barValue: 500,
                      barValue1: 300,
                      barValue2: 200,
                      lineValue: 400
                    },
                    {
                      week: "4",
                      barValue: 100,
                      barValue1: 400,
                      barValue2: 300,
                      lineValue: 50
                    }
                  ]}
                />
              </ContainerBox>
            </Grid>
          </AppGridContainer>
        </AppAnimate>
      )}
    </>
  );
};

export default Dashboard;
