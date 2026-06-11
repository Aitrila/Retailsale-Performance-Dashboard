import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0f4c81", "#2196f3", "#7dd3fc"];

export default function CustomerSegment({ data }) {
  const segmentSales = {};

  data.forEach((row) => {
    const segment = row.Segment || "Unknown";
    
    if (!segmentSales[segment]) {
      segmentSales[segment] = 0;
    }

    segmentSales[segment] += Number(row.Sales || 0);
  });

  const totalSales = Object.values(segmentSales).reduce(
    (sum, value) => sum + value,
    0
  );

  const chartData = Object.entries(segmentSales).map(
    ([name, sales]) => ({
      name,
      value: +((sales / totalSales) * 100).toFixed(1),
      display: `$${(sales / 1000000).toFixed(2)}M (${(
        (sales / totalSales) *
        100
      ).toFixed(1)}%)`,
    })
  );

  const renderLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    name,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 25;

    const x =
      cx + radius * Math.cos(-midAngle * RADIAN);
    const y =
      cy + radius * Math.sin(-midAngle * RADIAN);

    const item = chartData.find((d) => d.name === name);

    return (
      <text
        x={x}
        y={y}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fill="#1e40af"
        fontSize="14"
      >
        <tspan x={x}>{name}</tspan>

        <tspan
          x={x}
          dy="14"
          fontSize="12"
          fill="#555"
        >
          {item?.display}
        </tspan>
      </text>
    );
  };

  return (
    <div className="bg-white p-4 rounded shadow h-[380px]">
      <h2 className="font-semibold text-lg mb-2">
        Which Customer Segment Contributes the Most Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={2}
            label={renderLabel}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value, name, props) => [
              props.payload.display,
              name,
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}