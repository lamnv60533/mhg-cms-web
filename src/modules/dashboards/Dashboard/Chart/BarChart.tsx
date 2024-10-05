import { defaultTheme } from "@crema/constants/defaultConfig";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

const renderCustomLabel = (props) => {
  const { x, y, value } = props;

  return (
    <text
      x={x + 5} // Shift text slightly to the left
      y={y - 10}
      textAnchor="start" // Align the text to the left
      dominantBaseline="middle" // Vertically center the text
    >
      {value}
    </text>
  );
};
export interface ChartDataInterface {
  name: string;
  value: number;
}
const HorizontalBarChart = ({
  data,
  color,
}: {
  color?: string;
  data: ChartDataInterface[];
}) => {
  const barHeight = 50; // Fixed height for each bar
  const chartHeight = data.length * barHeight;
  return (
    <ResponsiveContainer height={Math.max(chartHeight, 300)} width="100%">
      <BarChart
        data={data}
        layout="vertical" // Make bars horizontal by setting layout to vertical
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid
          vertical={true}
          horizontal={false}
          stroke={defaultTheme.divider}
          strokeDasharray="5 5"
        />
        <XAxis type="number" /> {/* X-axis now represents the value */}
        <YAxis axisLine tick={false} width={1} dataKey="name" type="category" />
        <Bar barSize="15" dataKey="value" fill={color ?? "#3243FD"}>
          {/* Add labels above each bar */}
          <LabelList
            // offset={10}
            dataKey="name"
            content={renderCustomLabel}
            position="top"
          />
          <LabelList
            textAnchor="start"
            style={{
              fill: "white",
              fontSize: "10px",
            }}
            dataKey="value"
          />

          {/* Position labels above bars */}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
export default HorizontalBarChart;
