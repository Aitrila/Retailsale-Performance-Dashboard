import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#4f46e5",
  "#7c3aed",
  "#a78bfa",
  "#c4b5fd",
];

export default function USMap({ data }) {
  const regionSales = {};

  data.forEach((row) => {
  const region = row.Region || "Unknown";
    if (!regionSales[region]) {
      regionSales[region] = 0;
    }

    regionSales[region] += Number(row.Sales || 0);
  });

  const chartData = Object.entries(regionSales).map(
    ([name, value]) => ({
      name,
      value: Math.round(value),
    })
  );

  return (
    <div className="bg-white p-4 rounded shadow h-[350px]">
      <h2 className="font-semibold text-lg mb-4">
        Sales Distribution by Region
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label={({ name }) => name}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [
              `$${Number(value).toLocaleString()}`,
              "Sales",
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}