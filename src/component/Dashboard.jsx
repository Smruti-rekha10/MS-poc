import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, CartesianGrid, Legend,
  ComposedChart
} from "recharts";

export default function Dashboard() {

  // 🔢 KPI DATA
  const kpiData = [
    { title: "Revenue", value: "$120K", change: "+12%", color: "bg-green-100 text-green-600" },
    { title: "Profit", value: "$45K", change: "+8%", color: "bg-blue-100 text-blue-600" },
    { title: "Expenses", value: "$75K", change: "-5%", color: "bg-red-100 text-red-600" },
    { title: "Growth", value: "18%", change: "+3%", color: "bg-purple-100 text-purple-600" },
  ];

  // 📈 Revenue Trend
  const revenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 4780 },
    { month: "May", revenue: 5890 },
    { month: "Jun", revenue: 6390 },
  ];

  // 💹 Profit Growth
  const profitData = [
    { month: "Jan", profit: 1000 },
    { month: "Feb", profit: 1200 },
    { month: "Mar", profit: 1800 },
    { month: "Apr", profit: 1600 },
    { month: "May", profit: 2200 },
    { month: "Jun", profit: 2600 },
  ];

  // 📊 Stacked Bar
  const stackedData = [
    { month: "Jan", US: 400, India: 240, China: 300 },
    { month: "Feb", US: 300, India: 139, China: 200 },
    { month: "Mar", US: 200, India: 980, China: 278 },
    { month: "Apr", US: 278, India: 390, China: 189 },
    { month: "May", US: 189, India: 480, China: 239 },
  ];

  // 🥧 Donut
  const expenseData = [
    { name: "Salaries", value: 4000 },
    { name: "Marketing", value: 2000 },
    { name: "Tech", value: 1500 },
    { name: "Ops", value: 1000 },
  ];

  const COLORS = ["#4CAF50", "#FF9800", "#2196F3", "#E91E63"];

  // 📉 Composed Chart
  const composedData = [
    { month: "Jan", revenue: 4000, profit: 2400 },
    { month: "Feb", revenue: 3000, profit: 1398 },
    { month: "Mar", revenue: 5000, profit: 2800 },
    { month: "Apr", revenue: 4780, profit: 3908 },
    { month: "May", revenue: 5890, profit: 4800 },
  ];

  // 📊 Horizontal Bar
  const horizontalData = [
    { name: "US", value: 4000 },
    { name: "India", value: 3000 },
    { name: "China", value: 3500 },
    { name: "Israel", value: 1500 },
    { name: "ROW", value: 2000 },
  ];

  // 📈 Cumulative
  const cumulativeData = [
    { month: "Jan", revenue: 4000, expense: 2400 },
    { month: "Feb", revenue: 7000, expense: 4000 },
    { month: "Mar", revenue: 12000, expense: 6800 },
    { month: "Apr", revenue: 17000, expense: 9000 },
    { month: "May", revenue: 23000, expense: 12000 },
  ];

  return (
    <div className="px-6 py-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">📊 Dashboard</h1>

      {/* 💎 KPI CARDS */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white p-4 rounded-2xl shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">{kpi.title}</p>
              <h2 className="text-xl font-bold">{kpi.value}</h2>
              <p className="text-xs text-gray-400">{kpi.change}</p>
            </div>
            <div className={`px-3 py-2 rounded-xl ${kpi.color}`}>💰</div>
          </div>
        ))}
      </div>

      {/* 📊 MAIN CHARTS */}
      <div className="grid grid-cols-2 gap-6">

        {/* Line */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#4CAF50" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Area */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Profit Growth</h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="profit" stroke="#FF9800" fill="#FFE0B2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Stacked Bar */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Regional Contribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stackedData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="US" stackId="a" fill="#2196F3" />
              <Bar dataKey="India" stackId="a" fill="#4CAF50" />
              <Bar dataKey="China" stackId="a" fill="#FF9800" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Expense Breakdown</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={expenseData} dataKey="value" innerRadius={60} outerRadius={90}>
                {expenseData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ➕ EXTRA CHARTS */}
      <div className="grid grid-cols-2 gap-6 mt-6">

        {/* Composed */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Revenue vs Profit</h2>
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={composedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#2196F3" />
              <Line type="monotone" dataKey="profit" stroke="#4CAF50" strokeWidth={3} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-2">Region Performance</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={horizontalData} layout="vertical">
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar dataKey="value" fill="#FF9800" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Cumulative */}
        <div className="bg-white p-4 rounded-2xl shadow col-span-2">
          <h2 className="font-semibold mb-2">Cumulative Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={cumulativeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stackId="1" stroke="#4CAF50" fill="#A5D6A7" />
              <Area type="monotone" dataKey="expense" stackId="1" stroke="#E91E63" fill="#F8BBD0" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

   

    </div>
  );
}