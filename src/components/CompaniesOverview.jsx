import { useState } from "react";
import Tooltip from "../components/ToolTip";

const CompaniesOverview = () => {
  const [selectedCity, setSelectedCity] = useState("All");

  const companies = [
    { id: 1, name: "TechNova Pvt Ltd", industry: "Technology", city: "Mumbai", revenue: 450000, growth: 12, contracts: 3, outstanding: 75000, status: "Active", alert: "Payment Delayed" },
    { id: 2, name: "GreenLeaf Foods", industry: "FMCG", city: "Pune", revenue: 320000, growth: 8, contracts: 2, outstanding: 20000, status: "Active", alert: "" },
    { id: 3, name: "Skyline Infra", industry: "Infrastructure", city: "Bangalore", revenue: 800000, growth: -5, contracts: 5, outstanding: 150000, status: "Under Review", alert: "High Outstanding" },
    { id: 4, name: "BlueWave Logistics", industry: "Logistics", city: "Delhi", revenue: 600000, growth: 15, contracts: 4, outstanding: 50000, status: "Active", alert: "" },
    { id: 5, name: "AgroPlus Ltd", industry: "Agriculture", city: "Nashik", revenue: 250000, growth: 4, contracts: 1, outstanding: 10000, status: "On Hold", alert: "Contract Expiring" },
  ];

  const filteredCompanies = companies.filter(
    (company) =>
      selectedCity === "All" || company.city === selectedCity
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">
          Companies Watchlist
        </h2>

        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm"
        >
          <option>All</option>
          <option>Mumbai</option>
          <option>Pune</option>
          <option>Bangalore</option>
          <option>Delhi</option>
          <option>Nashik</option>
        </select>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {filteredCompanies.map((company, index) => (
          <div
            key={company.id}
            className={`bg-white rounded-xl p-4 shadow-sm 
              border border-gray-200
              hover:shadow-md transition-shadow duration-200
              ${
                company.status === "Active"
                  ? "border-l-4 border-l-green-500"
                  : company.status === "Under Review"
                  ? "border-l-4 border-l-yellow-500"
                  : "border-l-4 border-l-gray-400"
              }`}
          >
            <div className="flex justify-between items-center">

              {/* Left */}
              <div className="flex items-center gap-3">

                <div className="w-6 text-right text-sm font-semibold text-gray-600 tabular-nums">
                  {index + 1}.
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-base font-bold text-gray-900">
                      {company.name}
                    </h4>

                    <span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-700 rounded-full">
                      {company.city}
                    </span>

                    <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
                      {company.industry}
                    </span>
                  </div>

                  <div className="flex gap-2 flex-wrap">

                    <Tooltip text="Total monthly revenue">
                      <div className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        💰 ₹{company.revenue.toLocaleString()}
                      </div>
                    </Tooltip>

                    <Tooltip text="Month-over-month growth">
                      <div
                        className={`px-2.5 py-1 rounded-md text-xs ${
                          company.growth >= 0
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {company.growth >= 0 ? "▲" : "▼"} {Math.abs(company.growth)}%
                      </div>
                    </Tooltip>

                    <Tooltip text="Active contracts">
                      <div className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        📄 {company.contracts}
                      </div>
                    </Tooltip>

                    <Tooltip text="Outstanding pending payments">
                      <div className="px-2.5 py-1 bg-red-50 text-red-700 rounded-md text-xs">
                        💳 ₹{company.outstanding.toLocaleString()}
                      </div>
                    </Tooltip>

                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col items-end gap-2">
                <span
                  className={`px-3 py-0.5 text-xs font-medium rounded-full ${
                    company.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : company.status === "Under Review"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {company.status}
                </span>

                {company.alert && (
                  <span className="px-3 py-0.5 text-xs font-medium bg-red-100 text-red-600 rounded-full">
                    {company.alert}
                  </span>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default CompaniesOverview;
