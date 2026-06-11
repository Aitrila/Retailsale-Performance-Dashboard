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

const COLORS = [
  "#5b3f99",
  "#8b6fc9",
  "#a48fd1",
  "#c1b4df",
];

export default function RegionChart({ data }) {
  const regionSales = {};

  data.forEach((row) => {
    const region = row.Region || "Unknown";

    if (!regionSales[region]) {
      regionSales[region] = 0;
    }

    regionSales[region] += Number(row.Sales || 0);
  });

  const chartData = Object.entries(regionSales).map(
    ([region, sales]) => ({
      region,
      sales,
    })
  );

  return (
    <div className="bg-white p-4 rounded shadow h-[400px]">
      <h2 className="font-semibold text-lg mb-4">
        Which Regions Generate the Highest Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 10,
            left: 0,
            bottom: 5,
          }}
        >
          <XAxis dataKey="region" />

          <YAxis
            domain={["auto", "auto"]}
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
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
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