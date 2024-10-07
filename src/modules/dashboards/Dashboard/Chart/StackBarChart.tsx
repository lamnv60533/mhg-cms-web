import { Box, Checkbox, FormControlLabel } from "@mui/material";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

// New data for monthly performance of Product A and Product B
const data = [
  { month: "January", productA: 4000, productB: 2400 },
  { month: "February", productA: 3000, productB: 1398 },
  { month: "March", productA: 2000, productB: 9800 },
  { month: "April", productA: 2780, productB: 3908 },
  { month: "May", productA: 1890, productB: 4800 },
  { month: "June", productA: 2390, productB: 3800 },
  { month: "July", productA: 3490, productB: 4300 },
];

const MyStackedBarChartWithMUI = () => {
  // State to manage which bars are shown
  const [showProductA, setShowProductA] = useState(true);
  const [showProductB, setShowProductB] = useState(true);

  return (
    <Box sx={{ width: "100%", height: 300 }}>
      {/* MUI Checkbox Legend */}

      {/* Responsive Chart */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis tickLine={false} dataKey="month" />
          <YAxis />

          {showProductA && (
            <Bar
              barSize={15}
              dataKey="productA"
              stackId="a"
              fill="#8884d8"
              radius={[0, 0, 4, 4]} // No rounding for the bottom stacked bar
            />
          )}
          {showProductB && (
            <Bar
              barSize={15}
              dataKey="productB"
              stackId="a"
              fill="#82ca9d"
              radius={[5, 5, 0, 0]} // No rounding for the bottom stacked bar
            />
          )}
        </BarChart>
      </ResponsiveContainer>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center", // Center horizontally
          marginTop: 2, // Margin from the chart
          gap: 3, // Space between checkboxes
        }}
      >
        {/* Checkbox for Product A with custom color and border radius */}
        <FormControlLabel
          control={
            <Checkbox
              checked={showProductA}
              onChange={() => setShowProductA(!showProductA)}
              sx={{
                color: "#8884d8",
                "&.Mui-checked": {
                  color: "#8884d8",
                },
              }}
            />
          }
          label="Product A"
        />

        {/* Checkbox for Product B with custom color and border radius */}
        <FormControlLabel
          control={
            <Checkbox
              checked={showProductB}
              onChange={() => setShowProductB(!showProductB)}
              sx={{
                color: "#82ca9d",
                "&.Mui-checked": {
                  color: "#82ca9d",
                },
              }}
            />
          }
          label="Product B"
        />
      </Box>
    </Box>
  );
};

export default MyStackedBarChartWithMUI;
