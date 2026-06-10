import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Cell,
} from "recharts";

const data = [
  { region: "West", sales: 710000 },
  { region: "East", sales: 660000 },
  { region: "Central", sales: 490000 },
  { region: "South", sales: 390000 },
];

const COLORS = [
  "#5b3f99", // West
  "#8b6fc9", // East
  "#a48fd1", // Central
  "#c1b4df", // South
];

export default function RegionChart() {
  return (
    <div className="bg-white p-4 rounded shadow h-[400px]">
      <h2 className="font-semibold text-lg mb-4">
        Which Regions Generate the Highest Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 10,
            left: 0,
            bottom: 5,
          }}
        >
          <XAxis dataKey="region" />

          <YAxis
            domain={[0, 800000]}
            ticks={[0, 200000, 400000, 600000, 800000]}
            tickFormatter={(value) =>
              `$${(value / 1000000).toFixed(1)}M`
            }
          />

          <Tooltip
            formatter={(value) => [
              `$${(value / 1000000).toFixed(2)}M`,
              "Sales",
            ]}
          />

          <Bar dataKey="sales">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index]}
              />
            ))}

            <LabelList
              dataKey="sales"
              position="top"
              formatter={(value) =>
                `$${(value / 1000000).toFixed(2)}M`
              }
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}