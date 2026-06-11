import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function SalesTrendChart({ data }) {
  const yearlySales = {};

  data.forEach((row) => {
    const orderDate = row["Order Date"];

if (!orderDate) return;

const date = new Date(orderDate);
const year = date.getFullYear();

if (isNaN(year)) return;

    if (!yearlySales[year]) {
      yearlySales[year] = 0;
    }

    yearlySales[year] += Number(row.Sales || 0);
  });

  const chartData = Object.keys(yearlySales).map((year) => ({
    year,
    sales: yearlySales[year],
  }));

  return (
    <div className="bg-white p-4 rounded shadow h-[380px]">
      <h2 className="font-semibold text-2xl mb-3">
        How Have Sales Changed Over Time?
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart
          data={chartData}
          margin={{
            top: 35,
            right: 70,
            left: -10,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 5"
            stroke="#d1d5db"
          />

          <XAxis
            dataKey="year"
            tick={{ fontSize: 14 }}
          />

          <YAxis
            domain={["auto", "auto"]}
            tickFormatter={(value) =>
              `$${(value / 1000000).toFixed(1)}M`
            }
            tick={{ fontSize: 14 }}
          />

          <Tooltip
            formatter={(value) => [
              `$${(value / 1000000).toFixed(2)}M`,
              "Sales",
            ]}
          />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#1e88e5"
            strokeWidth={4}
            dot={{
              r: 8,
              fill: "#1e88e5",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{ r: 10 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}