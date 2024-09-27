import FusionCharts from "fusioncharts";
import Widgets from "fusioncharts/fusioncharts.widgets";
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
import { simpleGuageData } from "./data";

const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;
ReactFC.fcRoot(FusionCharts, Widgets, FusionTheme);

ReactFC.fcRoot(FusionCharts, Widgets, FusionTheme);

const chartConfigs = {
  type: "angulargauge",
  width: 600,
  height: 400,
  dataFormat: "json",
  dataSource: simpleGuageData,
};

const SimpleGuage = () => {
  return <ReactFusioncharts {...chartConfigs} />;
};

export default SimpleGuage;
