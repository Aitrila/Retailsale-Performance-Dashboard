import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "West", value: 710000 },
  { name: "East", value: 660000 },
  { name: "Central", value: 490000 },
  { name: "South", value: 390000 },
];

const COLORS = ["#4f46e5", "#7c3aed", "#a78bfa", "#c4b5fd"];

export default function USMap() {
  return (
    <div className="bg-white p-4 rounded shadow h-[350px]">
      <h2 className="font-semibold text-lg mb-4">
        Sales Distribution by State
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label={({ name }) => name}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}