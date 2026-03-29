

export default function ScenarioGrid({ data = [] ,title}) {
  const months = [
    "Jul-25","Aug-25","Sep-25","Q1",
    "Oct-25","Nov-25","Dec-25",
    "Jan-26","Feb-26","Mar-26","Q3",
    "Apr-26","May-26","Jun-26",
  ];

  const actualCount = 7; // first 7 = actual, rest = forecast

  const actualMonths = months.slice(0, actualCount);
  const forecastMonths = months.slice(actualCount);



return(
    <div className="p-6">
        <div className="border rounded-xl shadow-sm overflow-hidden">

  {/* 🔷 TABLE HEADER TITLE */}
{/* <div className="bg-black text-white text-center py-2 font-semibold text-lg border-b"> */}
 <div className="bg-blue-900 text-white text-center py-2 font-semibold text-lg border-b">
  {title}
</div>

  {/* 📊 TABLE */}
  <div className="overflow-auto">
    <table className="w-full border-collapse text-xs text-center">

      {/* 🔷 GROUP HEADER */}
      <thead>
        <tr className="bg-blue-700 text-white">
          <th className="border px-2 py-2"></th>

          <th colSpan={actualMonths.length} className="border px-2 py-2">
            Actual
          </th>

          <th colSpan={forecastMonths.length} className="border px-2 py-2">
            Forecast
          </th>
        </tr>

        {/* 🔷 MONTH HEADER */}
        <tr className="bg-blue-500 text-white">
          <th className="border px-2 py-2 text-left">Geo</th>

          {months.map((m, i) => (
            <th key={i} className="border px-2 py-2">
              {m}
            </th>
          ))}
        </tr>
      </thead>

      {/* 📊 BODY */}
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={months.length + 1} className="py-4 text-gray-400">
              No data available
            </td>
          </tr>
        ) : (
          data.map((row, i) => (
            <tr
              key={i}
              className={`${
                i === 0
                  ? "font-semibold bg-gray-100"
                  : "bg-white"
              }`}
            >
              <td className="border px-3 py-2 text-left font-medium">
                {row.geo}
              </td>

              {row.values.map((val, j) => (
                <td
                  key={j}
                  className={`border px-2 py-2 ${
                    j >= actualCount ? "bg-indigo-50" : ""
                  }`}
                >
                  {val}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>

    </table>
  </div>
</div>
    </div>
)
}