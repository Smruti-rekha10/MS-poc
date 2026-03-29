import { useState } from "react";

export default function EditableScenarioGrid({ data, setData }) {
  

  // 🧠 store original (never changes)
  const [originalData] = useState(data);

  const [editingCell, setEditingCell] = useState(null);

  const actualCount = 7;

  const months = [
    "Jul-25","Aug-25","Sep-25","Q1","Oct-25","Nov-25","Dec-25",
    "Jan-26","Feb-26","Mar-26","Q3","Apr-26","May-26","Jun-26",
  ];

  const handleChange = (rowIndex, colIndex, value) => {
    const updated = [...data];
    updated[rowIndex].values[colIndex] = Number(value);
    setData(updated);
  };

  return (
    <div className="p-6">
      <div className="border rounded-xl shadow-sm overflow-hidden">
      <div className="bg-blue-900 text-white text-center py-2 font-semibold text-lg border-b">
       Head Count- Current Year
      </div>

      <div className="overflow-auto  border shadow-sm">
        <table className="w-full text-[12px] border-collapse">

          {/* HEADER */}
          <thead>
            <tr>
              <th className="bg-slate-800 text-white px-3 py-2"></th>
              <th colSpan={actualCount} className="bg-blue-700 text-white">
                Actual
              </th>
              <th colSpan={months.length - actualCount} className="bg-indigo-600 text-white">
                Forecast ✏️
              </th>
            </tr>

            <tr>
              <th className="bg-slate-700 text-white px-3 py-2 text-left">
                Geo
              </th>

              {months.map((m, i) => (
                <th
                  key={i}
                  className={`px-2 py-2 text-white text-[11px]
                    ${i < actualCount ? "bg-blue-500" : "bg-indigo-500"}
                  `}
                >
                  {m}
                </th>
              ))}
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td className="sticky left-0 bg-white px-3 py-2 border font-medium text-left">
                  {row.geo}
                </td>

                {row.values.map((val, j) => {
                  const isForecast = j >= actualCount;
                  const isEditing =
                    editingCell?.row === i && editingCell?.col === j;

                  // 🔥 detect change
                  const originalValue =
                    originalData[i].values[j];

                  const isChanged =
                    isForecast && val !== originalValue;

                  return (
                    <td
                      key={j}
                      onClick={() =>
                        isForecast && setEditingCell({ row: i, col: j })
                      }
                      className={`border px-2 py-2 text-center cursor-pointer transition
                        
                        ${isForecast ? "hover:bg-indigo-100" : ""}
                        
                        ${isChanged ? "bg-yellow-100 font-semibold" : "bg-white"}
                        
                        ${isEditing ? "ring-2 ring-indigo-400 bg-white" : ""}
                      `}
                    >
                      {isEditing ? (
                        <input
                          type="number"
                          autoFocus
                          value={val}
                          onChange={(e) =>
                            handleChange(i, j, e.target.value)
                          }
                          onBlur={() => setEditingCell(null)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") setEditingCell(null);
                          }}
                          className="w-full text-center outline-none"
                        />
                      ) : (
                        val
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      </div>
    </div>
  );
}