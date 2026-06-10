const data = [
  { title: "Total Sales", value: "$2.25M" },
  { title: "Total Orders", value: "4,916" },
  { title: "Average Order Value", value: "$458" },
  { title: "Total Products", value: "1,860" },
  { title: "Total Customers", value: "793" },
];

export default function KPICards() {
  return (
    <div className="grid grid-cols-5 gap-4 mt-4">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-slate-700 text-white p-5 rounded-lg shadow-md hover:shadow-xl transition"
        >
          <h2 className="text-3xl font-bold">{item.value}</h2>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}