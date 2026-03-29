import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import FutureCount from "./component/Future";
import ProtectedRoute from "./component/ProtectedRoute";
import Layout from "./component/Layout";
import Current from "./component/Current";
import Scenario from "./component/Scenario";
import { DataProvider } from "./context/DataContext";


function App() {
  return (
      <DataProvider>
   <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTE */}
        <Route path="/" element={<Login />} />

        {/* PROTECTED ROUTES */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scenario" element={<Scenario />} />
          <Route path="/future" element={<FutureCount />} />
          <Route path="/current" element={<Current />} />
        </Route>

      </Routes>
    </BrowserRouter>
    </DataProvider>
  );
}

export default App;