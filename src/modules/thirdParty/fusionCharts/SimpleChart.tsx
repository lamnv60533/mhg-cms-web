import FusionCharts from "fusioncharts";
import Charts from "fusioncharts/fusioncharts.charts";
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
import { simpleChartData } from "./data";
const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;
ReactFC.fcRoot(FusionCharts, Charts, FusionTheme);

const chartConfigs = {
  type: "column2d",
  width: 600,
  height: 400,
  dataFormat: "json",
  dataSource: simpleChartData,
};

const SimpleChart = () => {
  return <ReactFusioncharts {...chartConfigs} />;
};

export default SimpleChart;
