
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import forecastData from "../assets/forecast_data.json";

function ForecastChart() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={forecastData.forecast}
          margin={{ top: 15, right: 20, left: 5, bottom: 15 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="Date"
            tickFormatter={(date) => date.slice(5)}
            tick={{ fontSize: 11 }}
          />

          <YAxis
            unit=" kWh"
            tick={{ fontSize: 11 }}
          />

          <Tooltip
            formatter={(value) =>
              `${Number(value).toFixed(2)} kWh`
            }
          />

          <Legend />

          <Line
            type="monotone"
            dataKey="Predicted_Consumption_kWh"
            name="Predicted Consumption"
            stroke="#23865c"
            strokeWidth={3}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ForecastChart;
