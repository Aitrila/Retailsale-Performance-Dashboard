import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

export default function TopProducts({ data }) {
  const productSales = {};

  data.forEach((row) => {
    const product = row["Product Name"];

    if (!productSales[product]) {
      productSales[product] = 0;
    }

    productSales[product] += Number(row.Sales || 0);
  });

  const chartData = Object.entries(productSales)
    .map(([product, sales]) => ({
      product:
        product.length > 15
          ? product.substring(0, 15) + "..."
          : product,
      sales: +(sales / 1000).toFixed(0), // K format
    }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 10);

  return (
    <div className="bg-white p-4 rounded shadow h-[350px]">
      <h2 className="font-semibold text-lg mb-4">
        What Are the Top 10 Products by Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{
            top: 5,
            right: 40,
            left: 40,
            bottom: 5,
          }}
        >
          <XAxis
            type="number"
            tickFormatter={(value) => `$${value}K`}
          />

          <YAxis
            dataKey="product"
            type="category"
            width={150}
            tick={{ fontSize: 11 }}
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