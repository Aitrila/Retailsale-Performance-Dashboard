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

const COLORS = ["#174A7E", "#2C7BC9", "#73A5D6"];

export default function CategoryChart({ data }) {
  const categorySales = {};

  data.forEach((row) => {
  const category = row.Category || "Unknown";

    if (!categorySales[category]) {
      categorySales[category] = 0;
    }

    categorySales[category] += Number(row.Sales || 0);
  });

  const chartData = Object.entries(categorySales).map(
    ([category, sales]) => ({
      category,
      sales,
    })
  );

  return (
    <div className="bg-white p-4 rounded shadow h-[400px]">
      <h2 className="font-semibold text-lg mb-4">
        Which Product Categories Generate the Most Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{
            top: 5,
            right: 40,
            left: 0,
            bottom: 15,
          }}
        >
          <XAxis
            type="number"
            tickFormatter={(value) =>
              `$${(value / 1000000).toFixed(1)}M`
            }
          />

          <YAxis
            type="category"
            dataKey="category"
            width={140}
            tick={{ fontSize: 17 }}

          />

          <Tooltip
            formatter={(value) => [
              `$${(value / 1000000).toFixed(2)}M`,
              "Sales",
            ]}
          />

          <Bar dataKey="sales" barSize={32}>
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

            <LabelList
              dataKey="sales"
              position="right"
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