import { Box, Typography } from "@mui/material";
import { useCallback } from "react";
import { Cell, Legend, Pie, PieChart } from "recharts";

const foodData = [
  { name: "Bánh mì", value: 53000, color: "#FFD200" },
  { name: "Gà", value: 19000, color: "#F68D2B" },
  { name: "Cà phê", value: 5500, color: "#F4A79D" },
  { name: "Sinh tố", value: 2300, color: "#344BFD" },
];

const FoodChart = () => {
  const renderCustomizedFoodLegend = useCallback(
    (props) => {
      const { payload } = props;
      return (
        <Box
          display="flex"
          flexWrap="wrap"
          gap="2rem"
          textAlign="left"
          alignItems="center"
        >
          {payload.map((entry, index) => (
            <Typography key={`item-${index}`} style={{ color: entry.color }}>
              {`${entry.value}: ${foodData[index].value}`}
            </Typography>
          ))}
        </Box>
      );
    },
    [foodData]
  );
  return (
    <PieChart width={230} height={230}>
      <Pie data={foodData} dataKey="value" innerRadius="60%" labelLine={false}>
        {foodData.map((entry, index) => (
          <Cell
            style={{ outline: "none" }}
            key={`cell-${index}`}
            fill={entry.color}
          />
        ))}
      </Pie>
      <Legend content={renderCustomizedFoodLegend} />
    </PieChart>
  );
};

export default FoodChart;
