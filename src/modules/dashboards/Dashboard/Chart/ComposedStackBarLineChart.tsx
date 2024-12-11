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
  time: string;
  newCustomer: number;
  oldCustomer: number;
  newLeavePercent: number;
  oldLeavePercent: number;
  trend: number;
}

const ComposedStackBarLineChart = ({
  data
}: {
  data: ChartDataInterface[];
}) => {
  const mapLegend = [
    "Khách hàng mới",
    "Tỷ lệ Khách hàng mới có nguy cơ rời đi",
    "Khách hàng cũ",
    "Tỷ lệ Khách cũ mới có nguy cơ rời đi",
    "Xu hướng"
  ];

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
          <XAxis dataKey="time" scale="band" />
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
                    {mapLegend[index]}
                  </li>
                ))}
              </ul>
            )}
          />
          <Bar
            dataKey="newCustomer"
            stackId="a"
            barSize={15}
            fill="#413ea0"
            radius={[0, 0, 4, 4]} // No rounding for the bottom stacked bar
          />
          <Bar
            dataKey="newLeavePercent"
            stackId="a"
            barSize={15}
            fill="#d4035a"
            radius={[5, 5, 0, 0]} // No rounding for the bottom stacked bar
          />
          <Bar
            dataKey="oldCustomer"
            stackId="b"
            barSize={15}
            fill="#82ca9d"
            radius={[0, 0, 4, 4]} // No rounding for the bottom stacked bar
          />
          <Bar
            dataKey="oldLeavePercent"
            stackId="b"
            barSize={15}
            fill="#c90f57e3"
            radius={[5, 5, 0, 0]} // No rounding for the bottom stacked bar
          />
          <Line type="monotone" dataKey="trend" stroke="#ff7300" />
        </ComposedChart>
      </ResponsiveContainer>
    </Box>
  );
};
export default ComposedStackBarLineChart;
