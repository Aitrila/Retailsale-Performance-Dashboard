export default function Insights({ data }) {
  const regionSales = {};
  const categorySales = {};
  const segmentSales = {};

  data.forEach((row) => {
    const sales = Number(row.Sales || 0);

    regionSales[row.Region] =
      (regionSales[row.Region] || 0) + sales;

    categorySales[row.Category] =
      (categorySales[row.Category] || 0) + sales;

    segmentSales[row.Segment] =
      (segmentSales[row.Segment] || 0) + sales;
  });

  const topRegion =
    Object.entries(regionSales).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || "N/A";

  const topCategory =
    Object.entries(categorySales).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || "N/A";

  const topSegment =
    Object.entries(segmentSales).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] || "N/A";

  return (
    <div className="bg-white p-4 rounded shadow h-[350px] overflow-y-auto">
      <h2 className="font-semibold text-lg mb-4">
        Key Insights
      </h2>

      <ul className="list-disc pl-5 space-y-2 text-sm">
        <li>{topCategory} generates the highest sales.</li>
        <li>{topRegion} region contributes the largest revenue.</li>
        <li>{topSegment} is the highest-performing customer segment.</li>
        <li>Insights are generated automatically from CSV data.</li>
      </ul>
    </div>
  );
}