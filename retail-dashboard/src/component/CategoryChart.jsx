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
  { category: "Technology", sales: 830000 },
  { category: "Furniture", sales: 720000 },
  { category: "Office Supplies", sales: 700000 },
];

const COLORS = [
  "#174A7E",
  "#2C7BC9",
  "#73A5D6",
];

export default function ProductCategories() {
  return (
    <div className="bg-white p-4 rounded shadow h-[400px]">
      <h2 className="font-semibold text-lg mb-4">
        Which Product Categories Generate the Most Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            top: 5,
            right: 40,
            left: 0,
            bottom: 15,
          }}
          barCategoryGap="5%"
        >
          <XAxis
            type="number"
            domain={[0, 1000000]}
            ticks={[0, 500000, 1000000]}
            tickFormatter={(value) =>
              `$${(value / 1000000).toFixed(1)}M`
            }
            axisLine={false}
            tickLine={false}
            tickMargin={-10}
          />

          <YAxis
            type="category"
            dataKey="category"
            width={110}
            tick={{ fontSize: 15 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            formatter={(value) => [
              `$${(value / 1000000).toFixed(2)}M`,
              "Sales",
            ]}
          />

          <Bar
            dataKey="sales"
            barSize={32}
            radius={[0, 0, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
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