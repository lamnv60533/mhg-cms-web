import FusionCharts from "fusioncharts";
import charts from "fusioncharts/fusioncharts.charts";
import { ComponentType } from "react";
import ReactFC from "react-fusioncharts";
const ReactFusioncharts: ComponentType<any> =
  ReactFC as unknown as ComponentType<any>;

charts(FusionCharts);

const StackedColumns = (props: any) => {
  return (
    <ReactFusioncharts
      {...props}
      type="stackedcolumn2d"
      width={600}
      height={400}
      dataFormat="JSON"
      data // source={stackChartData}
    />
  );
};

export default StackedColumns;
