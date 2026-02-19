const Orders = () => {
  return (
    <div className="min-h-screen bg-orange-50 p-8">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-semibold text-gray-900">
          Orders Dashboard
        </h1>

        <p className="text-sm text-gray-600 mt-1">
          Monitor and manage all company meal orders
        </p>
      </div>

      {/* Date Filter Section */}
      <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          View Orders By Custom Date
        </h2>

        <div className="flex flex-wrap gap-6 items-end">
          <div>
            <label className="block text-sm text-red-500/70 mb-2">
              From Date
            </label>
            <input
              type="date"
              className="border border-orange-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400/40 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-red-500/70 mb-2">
              To Date
            </label>
            <input
              type="date"
              className="border border-orange-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400/40 outline-none"
            />
          </div>

          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-lg font-medium hover:scale-[1.02] transition">
            Reset
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-6">
          <p className="text-sm text-gray-600">Total Orders</p>
          <h2 className="text-3xl font-semibold text-gray-900 mt-2">5</h2>
        </div>

        <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-6">
          <p className="text-sm text-gray-600">Total Quantity</p>
          <h2 className="text-3xl font-semibold text-gray-900 mt-2">11</h2>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-orange-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <tr>
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Restaurant</th>
              <th className="p-4 text-left">Qty</th>
              <th className="p-4 text-left">Order Date</th>
              <th className="p-4 text-left">Type</th>
              <th className="p-4 text-left">Created</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-100">
            {[
              {
                id: 1,
                company: "Tracelink",
                employee: "Pravin Agrawal",
                restaurant: "Pune Kitchen",
                qty: 1,
                date: "2026-02-12",
                type: "Lunch",
                created: "2026-02-11 10:47 PM",
              },
              {
                id: 2,
                company: "Tracelink",
                employee: "Mayuresh Khanaj",
                restaurant: "Pune Kitchen",
                qty: 2,
                date: "2026-02-12",
                type: "Dinner",
                created: "2026-02-11 10:46 PM",
              },
              {
                id: 3,
                company: "TekUnik",
                employee: "Rahul Sharma",
                restaurant: "RoshanRest",
                qty: 3,
                date: "2026-02-12",
                type: "Lunch",
                created: "2026-02-11 09:15 PM",
              },
              {
                id: 4,
                company: "FoodWave",
                employee: "Sneha Patil",
                restaurant: "Spice Garden",
                qty: 2,
                date: "2026-02-12",
                type: "Dinner",
                created: "2026-02-11 08:50 PM",
              },
              {
                id: 5,
                company: "CityEats",
                employee: "Amit Verma",
                restaurant: "Urban Tandoor",
                qty: 3,
                date: "2026-02-12",
                type: "Lunch",
                created: "2026-02-11 07:30 PM",
              },
            ].map((order) => (
              <tr key={order.id} className="hover:bg-orange-50 transition">
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.company}</td>
                <td className="p-4 font-medium">{order.employee}</td>
                <td className="p-4">{order.restaurant}</td>
                <td className="p-4 font-semibold text-orange-600">
                  {order.qty}
                </td>
                <td className="p-4">{order.date}</td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-600">
                    {order.type}
                  </span>
                </td>
                <td className="p-4 text-gray-500">{order.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
