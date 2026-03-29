
import { useState } from "react";

export default function CustomGrid() {
  const [editingCell, setEditingCell] = useState(null);

const [editableData, setEditableData] = useState([
  { geo: "Cloud + AI", values: [802,771,759,794,818,867,892,932,964,996,1036,1076,1107,1147] },
  { geo: "Core AI", values: [168,164,141,158,140,140,139,140,139,178,180,166,211,213] },
  { geo: "Microsoft Ai", values: [159,156,161,159,164,162,159,162,157,114,115,129,87,88] },
  { geo: "Technology & Research", values: [210,198,175,187,199,221,232,245,258,269,281,295,305,318] },
  { geo: "Cloud + AI", values: [120,115,132,128,140,155,162,170,182,195,205,218,225,238] },
  { geo: "Experience & Devices", values: [145,138,150,162,175,189,200,215,228,240,255,268,279,290] },

  { geo: "Cloud + AI", values: [900,880,870,910,940,980,1005,1040,1080,1120,1160,1200,1230,1270] },
  { geo: "Core AI", values: [180,175,160,170,165,168,172,174,178,185,190,195,200,205] },
  { geo: "Microsoft Ai", values: [140,145,150,148,152,149,151,153,150,120,125,130,95,100] },
  { geo: "Technology & Research", values: [220,210,200,215,225,240,255,270,285,300,315,330,345,360] },
  { geo: "Experience & Devices", values: [160,155,165,178,190,205,220,235,250,265,280,295,310,325] },

  { geo: "Cloud + AI", values: [950,920,905,940,980,1020,1060,1100,1140,1180,1220,1260,1300,1340] },
  { geo: "Core AI", values: [190,185,178,182,180,184,188,192,196,200,205,210,215,220] },
  { geo: "Microsoft Ai", values: [130,135,138,140,142,145,147,150,148,110,112,115,98,102] },
  { geo: "Technology & Research", values: [230,225,220,235,245,260,275,290,305,320,335,350,365,380] },
  { geo: "Experience & Devices", values: [170,165,175,188,200,215,230,245,260,275,290,305,320,335] },

  { geo: "Cloud + AI", values: [1000,970,960,990,1030,1070,1110,1150,1190,1230,1270,1310,1350,1390] },
  { geo: "Core AI", values: [200,195,188,192,190,194,198,202,206,210,215,220,225,230] },
  { geo: "Microsoft Ai", values: [120,125,130,132,135,138,140,142,140,105,108,110,100,105] },
  { geo: "Technology & Research", values: [240,235,230,245,255,270,285,300,315,330,345,360,375,390] },
  { geo: "Experience & Devices", values: [180,175,185,198,210,225,240,255,270,285,300,315,330,345] },

  { geo: "Cloud + AI", values: [1050,1020,1005,1040,1080,1120,1160,1200,1240,1280,1320,1360,1400,1440] },
  { geo: "Core AI", values: [210,205,198,202,200,204,208,212,216,220,225,230,235,240] },
  { geo: "Microsoft Ai", values: [115,120,125,128,130,132,135,138,135,100,102,105,95,98] },
  { geo: "Technology & Research", values: [250,245,240,255,265,280,295,310,325,340,355,370,385,400] },
  { geo: "Experience & Devices", values: [190,185,195,208,220,235,250,265,280,295,310,325,340,355] },

  { geo: "Cloud + AI", values: [1100,1070,1050,1080,1120,1160,1200,1240,1280,1320,1360,1400,1440,1480] },
  { geo: "Core AI", values: [220,215,208,212,210,214,218,222,226,230,235,240,245,250] },
  { geo: "Microsoft Ai", values: [110,115,120,122,125,128,130,132,130,98,100,102,92,95] },
  { geo: "Technology & Research", values: [260,255,250,265,275,290,305,320,335,350,365,380,395,410] },
  { geo: "Experience & Devices", values: [200,195,205,218,230,245,260,275,290,305,320,335,350,365] }
]);

  const months = [
    "Jul-25","Aug-25","Sep-25","Q1","Oct-25","Nov-25","Dec-25",
    "Jan-26","Feb-26","Mar-26","Q3","Apr-26","May-26","Jun-26",
  ];

  const handleChange = (rowIndex, colIndex, value) => {
    const updated = [...editableData];
    updated[rowIndex].values[colIndex] = Number(value);
    setEditableData(updated);
  };

  return (
    <div className="p-6">
      <div className="border rounded-xl shadow-sm overflow-hidden">

        <div className="bg-blue-900 text-white text-center py-2 font-semibold text-lg border-b">
          Future Head Count
        </div>

        <div className="overflow-auto border shadow-sm">
          <table className="w-full text-[12px] border-collapse">

            <thead>
              <tr>
                <th className="bg-slate-700 text-white px-3 py-2 text-left">
                  Exec Org Summary
                </th>

                {months.map((m, i) => (
                  <th key={i} className="px-2 py-2 text-white text-[11px] bg-indigo-500">
                    {m}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {editableData.map((row, i) => (
                <tr key={i}>
                  <td className="sticky left-0 bg-white px-3 py-2 border font-medium text-left">
                    {row.geo}
                  </td>

                  {row.values.map((val, j) => {
                    const isEditing =
                      editingCell?.row === i && editingCell?.col === j;

                    return (
                      <td
                        key={j}
                        onClick={() => setEditingCell({ row: i, col: j })}
                        className={`border px-2 py-2 text-center cursor-pointer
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