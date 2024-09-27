import FusionCharts from "fusioncharts";
import Maps from "fusioncharts/fusioncharts.maps";
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
import { worldMapData } from "./data";
const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;
ReactFC.fcRoot(FusionCharts, Maps, FusionTheme);

const chartConfigs = {
  type: "world",
  width: 600,
  height: 400,
  dataFormat: "json",
  dataSource: worldMapData,
};

const WorldMap = () => {
  return <ReactFusioncharts {...chartConfigs} />;
};

export default WorldMap;
