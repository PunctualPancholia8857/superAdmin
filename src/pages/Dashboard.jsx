import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { useNavigate } from "react-router-dom";

/* ✅ Custom Pie Tooltip */
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white px-3 py-2 rounded-lg border border-gray-200 shadow-md text-xs">
        <span className="font-medium">{payload[0].name}</span> :{" "}
        {payload[0].value}
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const navigate = useNavigate();

  const statusData = [
    { name: "Completed", value: 820 },
    { name: "Preparing", value: 120 },
    { name: "Out for Delivery", value: 95 },
    { name: "Cancelled", value: 45 },
  ];

  const hourlyData = [
    { hour: "9 AM", orders: 40 },
    { hour: "10 AM", orders: 65 },
    { hour: "11 AM", orders: 95 },
    { hour: "12 PM", orders: 140 },
    { hour: "1 PM", orders: 160 },
    { hour: "2 PM", orders: 120 },
    { hour: "3 PM", orders: 75 },
  ];

  const trendData = [
    { day: "14 Jan", orders: 120 },
    { day: "17 Jan", orders: 95 },
    { day: "20 Jan", orders: 130 },
    { day: "23 Jan", orders: 160 },
    { day: "26 Jan", orders: 125 },
    { day: "29 Jan", orders: 170 },
    { day: "1 Feb", orders: 90 },
    { day: "4 Feb", orders: 150 },
    { day: "7 Feb", orders: 110 },
    { day: "12 Feb", orders: 140 },
  ];

  const cityData = [
    { name: "Mumbai", value: 400 },
    { name: "Delhi", value: 300 },
    { name: "Bangalore", value: 250 },
    { name: "Hyderabad", value: 180 },
    { name: "Chennai", value: 120 },
  ];

  const COLORS = ["#f97316", "#fb923c", "#22c55e", "#3b82f6", "#a855f7"];

  const topCards = [
    { title: "Restaurants", value: "128", route: "/restaurants-overview" },
    { title: "Menu", value: "742", route: "/menu-overview" },
    { title: "Companies", value: "38", route: "/companies-overview" },
    { title: "Total Orders", value: "3,842", route: "/orders-overview" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Welcome Back, Admin
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here’s what’s happening with your business today.
        </p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {topCards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.route)}
            className="cursor-pointer bg-white rounded-xl shadow-sm border border-gray-200 p-4 transition hover:shadow-md hover:-translate-y-1"
          >
            <p className="text-xs text-gray-500">{card.title}</p>
            <h2 className="text-xl font-semibold text-gray-800 mt-1">
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Trend Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Revenue & Orders Trend
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="#f97316"
              fillOpacity={0.2}
              fill="#f97316"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* City + Order Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* City Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-[380px]">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            City Distribution
          </h3>

          <div className="flex-1 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cityData}
                  dataKey="value"
                  innerRadius={100}
                  outerRadius={135}
                  paddingAngle={3}
                  stroke="none"
                >
                  {cityData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip
                  content={<CustomPieTooltip />}
                  offset={20}
                  allowEscapeViewBox={{ x: true, y: true }}
                  wrapperStyle={{ zIndex: 1000 }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Text */}
            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xs text-gray-500">Total</p>
              <h4 className="text-2xl font-semibold text-gray-800">
                {cityData.reduce((acc, curr) => acc + curr.value, 0)}
              </h4>
              <p className="text-xs text-orange-500">Orders</p>
            </div>
          </div>
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-[380px]">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Order Status
          </h3>

          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={110}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip />
                <Bar dataKey="value" fill="#f97316" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Peak Order Time */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Peak Order Time
          </h3>

          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            System Alerts
          </h3>

          <div className="space-y-3 text-sm">
            <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-600">
              12 orders pending more than 20 minutes
            </div>
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md text-yellow-600">
              5 restaurants inactive today
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-md text-green-600">
              Revenue increased 8% vs yesterday
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
