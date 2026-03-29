import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import EditableScenarioGrid from "./EditableGrid";
import CustomGrid from "./CustomGrid";
CustomGrid

export default function Future() {
  const { data, setData } = useContext(DataContext);

  return (
    // <EditableScenarioGrid data={data} setData={setData} />
  <CustomGrid data={data} setData={setData}/>
  );
}