import { useState } from "react";
import { Search } from "lucide-react";

const Employees = () => {
  const [employees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@company.com",
      phone: "9876543210",
      company: "Infosys",
      totalOrders: 32,
      totalSpend: 18500,
      lastOrder: "12 Feb 2026",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Mehta",
      email: "priya@company.com",
      phone: "9123456780",
      company: "TCS",
      totalOrders: 18,
      totalSpend: 9200,
      lastOrder: "10 Feb 2026",
      status: "Blocked",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">Employees</h1>
        <p className="text-sm text-gray-500">
          Corporate users ordering food from partnered restaurants
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 bg-white border px-3 py-2 rounded-xl w-full md:w-1/3 shadow-sm">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search employee..."
          className="outline-none w-full text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            {/* Header */}
            <thead className="bg-gray-50 border-b">
              <tr className="text-gray-700">
                <th className="px-4 py-3 text-left font-semibold">Employee</th>
                <th className="px-4 py-3 text-left font-semibold">Company</th>
                <th className="px-4 py-3 text-left font-semibold">Orders</th>
                <th className="px-4 py-3 text-left font-semibold">Spend</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Actions</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    {/* Employee */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white text-sm font-semibold">
                          {emp.name.charAt(0)}
                        </div>
                        <div className="leading-tight">
                          <p className="font-medium text-gray-800">
                            {emp.name}
                          </p>
                          <p className="text-xs text-gray-500">{emp.email}</p>
                          <p className="text-xs text-gray-400">{emp.phone}</p>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-700">{emp.company}</p>
                      <p className="text-xs text-gray-500">ID: EMP{emp.id}</p>
                    </td>

                    {/* Orders */}
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">
                        {emp.totalOrders}
                      </p>
                      <p className="text-xs text-gray-500">{emp.lastOrder}</p>
                    </td>

                    {/* Spend */}
                    <td className="px-4 py-3 font-medium text-gray-800">
                      ₹ {emp.totalSpend.toLocaleString()}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 text-xs rounded-full ${
                          emp.status === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button className="text-xs px-3 py-1 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition">
                          View
                        </button>
                        <button className="text-xs px-3 py-1 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition">
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-6 text-center text-gray-400"
                  >
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Employees;
