import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Consumer",
    value: 51,
    display: "$1.15M (50.9%)",
  },
  {
    name: "Corporate",
    value: 30,
    display: "$0.68M (30.3%)",
  },
  {
    name: "Home Office",
    value: 19,
    display: "$0.42M (18.8%)",
  },
];

const COLORS = ["#0f4c81", "#2196f3", "#7dd3fc"];

export default function CustomerSegment() {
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

    const item = data.find((d) => d.name === name);

    return (
      <text
        x={x}
        y={y}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fill="#1e40af"
        fontSize="14"
      >
        <tspan x={x} dy="0">
          {name}
        </tspan>

        <tspan
          x={x}
          dy="14"
          fontSize="12"
          fill="#555"
        >
          {item.display}
        </tspan>
      </text>
    );
  };

  return (
    <div className="bg-white p-4 rounded shadow h-[380px]">
      <h2 className="font-semibold text-lg mb-2">
        Which Customer Segment
        Contributes the Most Sales?
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={2}
            label={renderLabel}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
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