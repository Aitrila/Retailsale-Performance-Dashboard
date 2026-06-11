export default function Header({
  selectedRegions,
  setSelectedRegions,
  selectedYears,
  setSelectedYears,
}) {
  const handleRegionChange = (region) => {
    setSelectedRegions((prev) =>
      prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region]
    );
  };

  const handleYearChange = (year) => {
    setSelectedYears((prev) =>
      prev.includes(year)
        ? prev.filter((y) => y !== year)
        : [...prev, year]
    );
  };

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
              Analyzing sales performance across products,
              customer segments, and regions.
            </p>

            <div className="mt-2 text-sm text-blue-600 font-medium">
              Active Filters:
              {" "}
              {selectedRegions.length
                ? selectedRegions.join(", ")
                : "All Regions"}
              {" | "}
              {selectedYears.length
                ? selectedYears.join(", ")
                : "All Years"}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex gap-3">
          {/* Region Filter */}
          <div className="bg-gray-100 p-4 rounded w-48 h-[180px]">
            <h3 className="font-semibold text-lg mb-3">
              Region
            </h3>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedRegions.includes("Central")}
                onChange={() =>
                  handleRegionChange("Central")
                }
              />
              Central
            </label>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedRegions.includes("East")}
                onChange={() =>
                  handleRegionChange("East")
                }
              />
              East
            </label>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedRegions.includes("South")}
                onChange={() =>
                  handleRegionChange("South")
                }
              />
              South
            </label>

            <label className="block">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedRegions.includes("West")}
                onChange={() =>
                  handleRegionChange("West")
                }
              />
              West
            </label>
          </div>

          {/* Year Filter */}
          <div className="bg-gray-100 p-4 rounded w-28 h-[180px]">
            <h3 className="font-semibold text-lg mb-3">
              Year
            </h3>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedYears.includes(2015)}
                onChange={() =>
                  handleYearChange(2015)
                }
              />
              2015
            </label>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedYears.includes(2016)}
                onChange={() =>
                  handleYearChange(2016)
                }
              />
              2016
            </label>

            <label className="block mb-2">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedYears.includes(2017)}
                onChange={() =>
                  handleYearChange(2017)
                }
              />
              2017
            </label>

            <label className="block">
              <input
                type="checkbox"
                className="mr-2"
                checked={selectedYears.includes(2018)}
                onChange={() =>
                  handleYearChange(2018)
                }
              />
              2018
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}