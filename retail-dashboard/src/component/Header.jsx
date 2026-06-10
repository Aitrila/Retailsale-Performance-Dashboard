export default function Header() {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4">
      <div className="flex justify-between items-start">

        {/* Left */}
        <div className="flex gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-5xl">
            📈
          </div>

          <div>
            <h1 className="text-[42px] font-bold leading-tight">
              Global Superstore Sales Performance Overview
            </h1>

            <p className="text-gray-600 text-xl mt-1">
              Analyzing sales performance across products, customer segments,
              and regions.
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex gap-3">

          <div className="bg-gray-100 p-4 rounded w-48 h-[180px]">
            <h3 className="font-semibold text-lg mb-3">
              Region
            </h3>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              Central
            </label>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              East
            </label>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              South
            </label>

            <label className="block">
              <input type="checkbox" className="mr-2" />
              West
            </label>
          </div>

          <div className="bg-gray-100 p-4 rounded w-24 h-[180px]">
            <h3 className="font-semibold text-lg mb-3">
              Year
            </h3>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              2015
            </label>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              2016
            </label>

            <label className="block mb-2">
              <input type="checkbox" className="mr-2" />
              2017
            </label>

            <label className="block">
              <input type="checkbox" className="mr-2" />
              2018
            </label>
          </div>

        </div>
      </div>
    </div>
  );
}