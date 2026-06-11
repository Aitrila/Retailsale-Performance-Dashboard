
import { useEffect, useState } from "react";
import Papa from "papaparse";

import Header from "./component/Header";
import KPICards from "./component/KPICards";
import SalesTrendChart from "./component/SalesTrendChart";
import CategoryChart from "./component/CategoryChart";
import RegionChart from "./component/RegionChart";
import TopProducts from "./component/TopProducts";
import CustomerSegment from "./component/CustomerSegment";
import USMap from "./component/USMap";
import Insights from "./component/Insights";

  function App() {
  const [data, setData] = useState([]);
   const [selectedRegions, setSelectedRegions] = useState([]);
   const [selectedYears, setSelectedYears] = useState([]);

  useEffect(() => {

    
  Papa.parse("/train.csv", {
    download: true,
    header: true,
    complete: (results) => {
      const cleanData = results.data.filter(
        (row) => row["Order ID"]
      );

      setData(cleanData);
    },
  });
}, []);

const filteredData = data.filter((row) => {
  const regionMatch =
    selectedRegions.length === 0 ||
    selectedRegions.includes(row.Region);

  const year = new Date(row["Order Date"]).getFullYear();

  const yearMatch =
    selectedYears.length === 0 ||
    selectedYears.includes(year);

  return regionMatch && yearMatch;
});

  return (
    <div className="bg-gray-100 min-h-screen p-5">
      <Header
  selectedRegions={selectedRegions}
  setSelectedRegions={setSelectedRegions}
  selectedYears={selectedYears}
  setSelectedYears={setSelectedYears}
  />
      <p className="mb-4 font-bold">
      Total Records: {data.length}
     </p>
      <KPICards data={filteredData}/>

      {/* First Row */}
      <div className="grid grid-cols-12 gap-4 mt-4">
        <div className="col-span-5">
          <SalesTrendChart data={filteredData}/>
        </div>

        <div className="col-span-3">
          <CategoryChart data={filteredData}/>
        </div>

        <div className="col-span-4">
          <RegionChart data={filteredData}/>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-12 gap-4 mt-4">
        <div className="col-span-4">
          <TopProducts data={filteredData}/>
        </div>

        <div className="col-span-3">
          <CustomerSegment data={filteredData} />
        </div>

        <div className="col-span-3">
          <USMap data={filteredData}/>
        </div>

        <div className="col-span-2">
          <Insights data={filteredData}/>
        </div>
      </div>
    </div>
  );
}

export default App;