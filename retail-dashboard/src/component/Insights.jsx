export default function Insights() {
  return (
    <div className="bg-white p-4 rounded shadow h-[350px] overflow-y-auto">
      <h2 className="font-semibold text-lg mb-4">
        Key Insights
      </h2>

      <ul className="list-disc pl-5 space-y-2 text-sm">
        <li>Sales increased steadily from 2016 to 2018.</li>
        <li>Technology generates the highest sales.</li>
        <li>West region contributes the largest share.</li>
        <li>Consumer segment accounts for most revenue.</li>
      </ul>
    </div>
  );
}