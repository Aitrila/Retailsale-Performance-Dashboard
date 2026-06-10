import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const data = [
  { product: "Canon ImageClass", sales: 62 },
  { product: "Fellowes PB500", sales: 27 },
  { product: "Cisco Telepresence", sales: 23 },
  { product: "Hon 5400 Series", sales: 22 },
  { product: "GBC Docubind", sales: 20 },
  { product: "GBC Ibimaster 500", sales: 19 },
  { product: "Hewlett Packard LJ", sales: 19 },
  { product: "HP Designjet T520", sales: 18 },
  { product: "GBC Docubind P400", sales: 18 },
  { product: "High Speed Auto", sales: 17 },
];

export default function TopProducts() {
  return (
    <div className="bg-white p-4 rounded shadow h-[350px]">
      <h2 className="font-semibold text-lg mb-4">
        What Are the Top 10 Products by Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            top: 5,
            right: 40,
            left: 10,
            bottom: 5,
          }}
        >
          <XAxis
            type="number"
            domain={[0, 80]}
            ticks={[0, 50]}
            tickFormatter={(value) => `$${value}K`}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            dataKey="product"
            type="category"
            width={150}
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            formatter={(value) => [`$${value}K`, "Sales"]}
          />

          <Bar
            dataKey="sales"
            fill="#4285F4"
            radius={[0, 4, 4, 0]}
            barSize={14}
          >
            <LabelList
              dataKey="sales"
              position="right"
              formatter={(value) => `$${value}K`}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}