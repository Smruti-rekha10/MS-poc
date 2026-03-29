import { useState,useContext,useEffect } from "react";
import ScenarioGrid from "./Grid";
import { DataContext } from "../context/DataContext";
import EditableScenarioGrid from "./EditableGrid";

export default function Scenario() {
  const [dropdown1, setDropdown1] = useState("");
  const [dropdown2, setDropdown2] = useState("");
  const [dropdown3, setDropdown3] = useState("");
  const [user, setUser] = useState(null);
   const { data,baseData,setData,newData } = useContext(DataContext);

useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (storedUser) {
    try {
      setUser(JSON.parse(storedUser));
    } catch (err) {
      console.error("Invalid user data in localStorage");
    }
  }
}, []);
   
console.log("Usee",user)

  return (
    <div className="px-6 py-6">

      {/* 🧾 SINGLE CARD */}
      <div className="bg-white shadow-md rounded-2xl p-6 space-y-6">

        {/* 🔽 FILTER SECTION */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Filters
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Dropdown 1 */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-1">
               Exec Org Summary
              </label>
              <select
                value={dropdown1}
                onChange={(e) => setDropdown1(e.target.value)}
                className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                 <option value="1"></option>
                <option value="A">Cloud + AI</option>
                <option value="B">Core AI</option>
                <option value="C">Experience + Devices</option>
                <option value="D">Microsoft AI</option>
                <option value="E">Microsoft Security</option>
                 <option value="F">Technology & Research</option>
              </select>
            </div>

            {/* Dropdown 2 */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-1">
                L2
              </label>
              <select
                value={dropdown2}
                onChange={(e) => setDropdown2(e.target.value)}
                className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                <option value="1"></option>
                <option value="X">Anand Gupta</option>
                <option value="Y">Krishan Jhanwar</option>
                <option value="z">Khalandar Khan</option>
                <option value="l">Shiva kumar</option>
              </select>
            </div>

            {/* Dropdown 3 */}
            <div className="flex flex-col">
              <label className="text-sm text-gray-600 mb-1">
                Sec
              </label>
              <select
                value={dropdown3}
                onChange={(e) => setDropdown3(e.target.value)}
                className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
              <option value="1"></option>
                <option value="1">COGS</option>
                <option value="2">OPEX</option>
              </select>
            </div>

          </div>
        </div>

        {/* ➖ Divider */}
        <div className="border-t"></div>

        {/* 📊 GRID SECTION */}
        <div className="space-y-6">
       
         {/* <ScenarioGrid data={data}  title='Head Count- Current Year'/> */}
          <EditableScenarioGrid data={data} setData={setData} />
         <ScenarioGrid data={baseData} title="Existing GEOMIX Trend- Historical Data"/>
         
         {user?.role === 'admin' &&  
          <ScenarioGrid data={newData} title="COST "/>
         }
        
        </div>

      </div>
    </div>
  );
}