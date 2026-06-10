import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { year: "2015", sales: 480000 },
  { year: "2016", sales: 450000 },
  { year: "2017", sales: 600000 },
  { year: "2018", sales: 721000 },
];

export default function SalesTrend() {
  return (
    <div className="bg-white p-4 rounded shadow h-[380px]">
      <h2 className="font-semibold text-2xl mb-3">
        How Have Sales Changed Over Time?
      </h2>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart
          data={data}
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
            domain={[400000, 800000]}
            ticks={[
              400000,
              500000,
              600000,
              700000,
              800000,
            ]}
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
              r: 10,
              fill: "#1e88e5",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 12,
            }}
            label={({ x, y, value, index }) => {
              const positions = [
                { dx: 15, dy: -5 },   // 2015
             { dx: -5, dy: -20 },  // 2016
             { dx: -10, dy: -20 }, // 2017
             { dx: -25, dy: -15 }, // 2018
              ];

              return (
                <text
                  x={x + positions[index].dx}
                  y={y + positions[index].dy}
                  fontSize="14"
                  fill="#666"
                  fontWeight="500"
                >
                  {`$${(value / 1000000).toFixed(2)}M`}
                </text>
              );
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}