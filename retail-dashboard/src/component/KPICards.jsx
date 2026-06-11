export default function KPICards({ data }) {
  const totalSales = data.reduce(
    (sum, row) => sum + Number(row.Sales || 0),
    0
  );

  const totalOrders = new Set(
    data.map((row) => row["Order ID"])
  ).size;

  const totalProducts = new Set(
    data.map((row) => row["Product ID"])
  ).size;

  const totalCustomers = new Set(
    data.map((row) => row["Customer ID"])
  ).size;

  const avgOrderValue =
    totalOrders > 0
      ? (totalSales / totalOrders).toFixed(0)
      : 0;

  const cards = [
    {
      title: "Total Sales",
      value: `$${(totalSales / 1000000).toFixed(2)}M`,
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString(),
    },
    {
      title: "Average Order Value",
      value: `$${avgOrderValue}`,
    },
    {
      title: "Total Products",
      value: totalProducts.toLocaleString(),
    },
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString(),
    },
  ];

  return (
    <div className="grid grid-cols-5 gap-4 mt-4">
      {cards.map((item, index) => (
        <div
          key={index}
          className="bg-slate-700 text-white p-5 rounded-lg shadow-md"
        >
          <h2 className="text-3xl font-bold">{item.value}</h2>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}