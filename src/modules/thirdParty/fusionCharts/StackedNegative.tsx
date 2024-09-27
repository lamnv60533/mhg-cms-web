import FusionCharts from "fusioncharts";
import charts from "fusioncharts/fusioncharts.charts";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;

charts(FusionCharts);

const StackedNegative = () => {
  return (
    <ReactFusioncharts
      type="stackedcolumn2d"
      width={600}
      height={400}
      dataFormat="JSON"
      data // source={stackNegChartData}
    />
  );
};

export default StackedNegative;
