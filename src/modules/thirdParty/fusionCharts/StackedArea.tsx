import FusionCharts from "fusioncharts";
import charts from "fusioncharts/fusioncharts.charts";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;

charts(FusionCharts);

const StackedArea = () => {
  return (
    <ReactFusioncharts
      type="stackedarea2d"
      width={600}
      height={400}
      dataFormat="JSON"
      data // source={stackAreaData}
    />
  );
};

export default StackedArea;
