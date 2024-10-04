import { Box, Typography } from "@mui/material";
import { useCallback } from "react";
import { Cell, Legend, Pie, PieChart } from "recharts";

const pieData = [
  { name: "Đã thanh toán", value: 400, color: "#F4A79D" },
  { name: "Chưa thanh toán", value: 300, color: "#344BFD" },
];
const PaidChart = () => {
  const renderCustomizedLegend = useCallback(
    (props) => {
      const { payload } = props;
      return (
        <Box display="flex" flexDirection="column" alignItems="center">
          {payload.map((entry, index) => (
            <Typography key={`item-${index}`} style={{ color: entry.color }}>
              {`${entry.value}: ${pieData[index].value}`}
            </Typography>
          ))}
        </Box>
      );
    },
    [pieData]
  );

  const renderCustomizedLabel = useCallback(
    ({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
      const RADIAN = Math.PI / 180;
      const radius = innerRadius + (outerRadius - innerRadius) * 0.5; // Adjust the factor to control distance
      const x = cx + radius * Math.cos(-midAngle * RADIAN);
      const y = cy + radius * Math.sin(-midAngle * RADIAN);

      return (
        <text
          x={x}
          y={y}
          fill="white"
          textAnchor={x > cx ? "start" : "end"}
          dominantBaseline="central"
        >
          {value}
        </text>
      );
    },
    []
  );
  return (
    <PieChart width={230} height={230}>
      <Pie
        data={pieData}
        dataKey="value"
        innerRadius="40%"
        activeShape={renderCustomizedLabel}
        labelLine={false}
        label={renderCustomizedLabel} // Use the custom label renderer
      >
        {pieData.map((entry, index) => (
          <Cell
            style={{ outline: "none" }}
            key={`cell-${index}`}
            fill={entry.color}
          />
        ))}
      </Pie>
      <Legend content={renderCustomizedLegend} />
    </PieChart>
  );
};

export default PaidChart;
