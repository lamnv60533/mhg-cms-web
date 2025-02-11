import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from "recharts";
import { Box } from "@mui/material";

export interface ChartDataInterface {
  week: string;
  barValue: number;
  barValue1: number;
  barValue2: number;
  lineValue: number;
}

const ComposedBarLineChart = ({ data }: { data: ChartDataInterface[] }) => {
  return (
    <Box height="300px" width="100%">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          width={500}
          height={400}
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" scale="band" />
          <YAxis />
          {/*<Tooltip content={<CustomTooltip />} />*/}
          <Legend
            content={({ payload }) => (
              <ul style={{ textAlign: "center" }}>
                {payload.map((entry, index) => (
                  <li
                    key={index}
                    style={{
                      color: entry.color,
                      display: "inline-block",
                      marginRight: "10px"
                    }}
                  >
                    {index < 3 ? `Product ${index + 1}` : `Trend`}
                  </li>
                ))}
              </ul>
            )}
          />
          <Bar
            dataKey="barValue"
            barSize={15}
            fill="#413ea0"
            radius={[5, 5, 4, 4]}
          />
          <Bar
            dataKey="barValue1"
            barSize={15}
            fill="#8884d8"
            radius={[5, 5, 4, 4]}
          />
          <Bar
            dataKey="barValue2"
            barSize={15}
            fill="#82ca9d"
            radius={[5, 5, 4, 4]}
          />
          <Line type="monotone" dataKey="lineValue" stroke="#ff7300" />
        </ComposedChart>
      </ResponsiveContainer>
    </Box>
  );
};
export default ComposedBarLineChart;
