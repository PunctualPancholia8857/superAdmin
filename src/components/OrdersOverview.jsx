import { useState } from "react";

const OrdersOverview = () => {
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const orders = [
    {
      id: "ORD-1001",
      customer: "Raj Mehta",
      restaurant: "Spice Garden",
      value: 850,
      status: "Preparing",
      time: "12:45 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1002",
      customer: "Anita Shah",
      restaurant: "Urban Tandoor",
      value: 620,
      status: "Pending",
      time: "12:52 PM",
      payment: "Card",
    },
    {
      id: "ORD-1003",
      customer: "Vikas Jain",
      restaurant: "Dragon Bowl",
      value: 1240,
      status: "Out for Delivery",
      time: "12:30 PM",
      payment: "COD",
    },
    {
      id: "ORD-1004",
      customer: "Neha Kapoor",
      restaurant: "Royal Biryani",
      value: 430,
      status: "Completed",
      time: "12:10 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1005",
      customer: "Arjun Patel",
      restaurant: "Pizza Hub",
      value: 990,
      status: "Cancelled",
      time: "11:55 AM",
      payment: "Card",
    },
    {
      id: "ORD-1006",
      customer: "Karan Singh",
      restaurant: "Burger Point",
      value: 560,
      status: "Preparing",
      time: "1:05 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1007",
      customer: "Sneha Rao",
      restaurant: "Green Bites",
      value: 710,
      status: "Pending",
      time: "1:10 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1008",
      customer: "Rohit Verma",
      restaurant: "BBQ Nation",
      value: 1750,
      status: "Out for Delivery",
      time: "12:40 PM",
      payment: "Card",
    },
    {
      id: "ORD-1009",
      customer: "Meera Joshi",
      restaurant: "Tandoori Nights",
      value: 880,
      status: "Completed",
      time: "1:25 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1010",
      customer: "Aman Gupta",
      restaurant: "Food Plaza",
      value: 540,
      status: "Preparing",
      time: "1:40 PM",
      payment: "Card",
    },
    {
      id: "ORD-1011",
      customer: "Priyanka Nair",
      restaurant: "South Express",
      value: 1320,
      status: "Out for Delivery",
      time: "1:55 PM",
      payment: "COD",
    },
    {
      id: "ORD-1012",
      customer: "Sahil Khan",
      restaurant: "Wrap & Roll",
      value: 460,
      status: "Pending",
      time: "2:05 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1013",
      customer: "Nikita Sharma",
      restaurant: "Urban Bites",
      value: 920,
      status: "Completed",
      time: "2:15 PM",
      payment: "Card",
    },
    {
      id: "ORD-1014",
      customer: "Rakesh Iyer",
      restaurant: "Spicy Hub",
      value: 760,
      status: "Cancelled",
      time: "2:25 PM",
      payment: "UPI",
    },
    {
      id: "ORD-1015",
      customer: "Divya Patel",
      restaurant: "Cafe Delight",
      value: 1340,
      status: "Preparing",
      time: "2:40 PM",
      payment: "Card",
    },
  ];

  // 🔥 KPI CALCULATIONS
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, curr) => acc + curr.value, 0);
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const cancelledCount = orders.filter((o) => o.status === "Cancelled").length;
  const avgOrderValue = Math.round(totalRevenue / totalOrders);

  // 🔥 FILTER LOGIC
  const filteredOrders = orders.filter(
    (order) =>
      (selectedStatus === "All" || order.status === selectedStatus) &&
      (order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.restaurant.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Preparing: "bg-blue-100 text-blue-700",
    "Out for Delivery": "bg-purple-100 text-purple-700",
    Completed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Orders Overview</h2>

      {/* KPI STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-xs text-gray-500">Total Orders</p>
          <h3 className="text-lg font-bold">{totalOrders}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-xs text-gray-500">Revenue Today</p>
          <h3 className="text-lg font-bold">₹{totalRevenue}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-xs text-gray-500">Pending</p>
          <h3 className="text-lg font-bold text-yellow-600">{pendingCount}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-xs text-gray-500">Cancelled</p>
          <h3 className="text-lg font-bold text-red-600">{cancelledCount}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <p className="text-xs text-gray-500">Avg Order Value</p>
          <h3 className="text-lg font-bold">₹{avgOrderValue}</h3>
        </div>
      </div>

      {/* FILTERS (FULLY FUNCTIONAL) */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search Order ID, Customer, Restaurant..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white"
        />

        {[
          "All",
          "Pending",
          "Preparing",
          "Out for Delivery",
          "Completed",
          "Cancelled",
        ].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-3 py-1 text-xs rounded-full border transition ${
              selectedStatus === status
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* ORDERS LIST */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* HEADER */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] px-6 py-3 text-xs uppercase tracking-wide text-gray-400 border-b border-gray-200">
          <div>Order</div>
          <div className="text-right">Amount</div>
          <div className="text-center">Time</div>
          <div className="text-center">Payment</div>
          <div className="text-right">Status</div>
        </div>

        {/* ROWS */}
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] items-center px-6 py-3 text-sm border-b border-gray-100 hover:bg-gray-50 transition"
          >
            {/* Order */}
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900">{order.id}</span>
              <span className="text-gray-500 text-xs">{order.customer}</span>
              <span className="text-gray-400 text-xs">{order.restaurant}</span>
            </div>

            {/* Amount */}
            <div className="text-right font-semibold text-gray-900 tabular-nums">
              ₹{order.value}
            </div>

            {/* Time */}
            <div className="text-center text-gray-700">{order.time}</div>

            {/* Payment */}
            <div className="text-center text-gray-700">{order.payment}</div>

            {/* Status */}
            <div className="flex justify-end">
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full ${statusStyles[order.status]}`}
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="p-6 text-center text-gray-500 text-sm">
            No orders found.
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersOverview;
