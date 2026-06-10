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
  return (
    <div className="bg-gray-100 min-h-screen p-5">
      <Header />
      <KPICards />

      {/* First Row */}
      <div className="grid grid-cols-12 gap-4 mt-4">
        <div className="col-span-5">
          <SalesTrendChart />
        </div>

        <div className="col-span-3">
          <CategoryChart />
        </div>

        <div className="col-span-4">
          <RegionChart />
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-12 gap-4 mt-4">
        <div className="col-span-4">
          <TopProducts />
        </div>

        <div className="col-span-3">
          <CustomerSegment />
        </div>

        <div className="col-span-3">
          <USMap />
        </div>

        <div className="col-span-2">
          <Insights />
        </div>
      </div>
    </div>
  );
}

export default App;