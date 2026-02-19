import React, { useState } from "react";
import { Plus, ChevronRight } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  gst: "",
  website: "",
  cities: "",
  employees: "",
  subscription: "Basic",
  billingCycle: "Monthly",
  status: "Active",
  lunchOpen: "",
  lunchClose: "",
  breakfastOpen: "",
  breakfastClose: "",
  dinnerOpen: "",
  dinnerClose: "",

  // ✅ NEW
  dailyMealLimit: 1,
  breakfastLimit: 1,
  lunchLimit: 1,
  dinnerLimit: 1,
};

const Companies = () => {
  const [companies, setCompanies] = useState([
    {
      id: crypto.randomUUID(),
      name: "TechNova Pvt Ltd",
      email: "contact@technova.com",
      phone: "9876543210",
      gst: "27AAACT1234A1Z5",
      website: "www.technova.com",
      cities: "Mumbai",
      employees: "120",
      subscription: "Pro",
      billingCycle: "Monthly",
      status: "Active",
      breakfastOpen: "08:00",
      breakfastClose: "10:30",
      lunchOpen: "12:00",
      lunchClose: "15:00",
      dinnerOpen: "19:00",
      dinnerClose: "22:00",
    },
  ]);

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [expandedRow, setExpandedRow] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!formData.name || !formData.email) return;

    setCompanies((prev) =>
      editingId
        ? prev.map((c) => (c.id === editingId ? { ...c, ...formData } : c))
        : [...prev, { id: crypto.randomUUID(), ...formData }],
    );

    resetForm();
  };

  const handleEdit = (company) => {
    setFormData(company);
    setEditingId(company.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const filteredCompanies = companies.filter((company) =>
    [
      company.name,
      company.email,
      company.cities,
      company.gst,
      company.subscription,
      company.status,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const toggleRow = (id) => {
    setExpandedRow((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6 w-full p-6">
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Companies</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor all registered companies
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 h-10 px-3 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
          />

          <button
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-md shadow-sm transition-all"
          >
            <Plus size={16} />
            Add Company
          </button>
        </div>
      </div>

      {/* ADD COMPANY FORM (FULLY PRESERVED) */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          showForm ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            {editingId ? "Edit Company" : "Add Company"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Company Name"
            />
            <Input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
            />
            <Input
              name="gst"
              value={formData.gst}
              onChange={handleChange}
              placeholder="GSTIN Number"
            />
            <Input
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="Website"
            />
            <Input
              name="cities"
              value={formData.cities}
              onChange={handleChange}
              placeholder="Cities"
            />
            <Input
              name="employees"
              value={formData.employees}
              onChange={handleChange}
              placeholder="Employees"
            />
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 space-y-4 mt-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Subscription Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Select
                name="subscription"
                value={formData.subscription}
                onChange={handleChange}
                options={["Basic", "Pro", "Enterprise"]}
              />
              <Select
                name="billingCycle"
                value={formData.billingCycle}
                onChange={handleChange}
                options={["Monthly", "Quarterly", "Yearly"]}
              />
              <Select
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={["Active", "Inactive"]}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 space-y-4 mt-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Meal Timings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TimeBlock
                label="Breakfast"
                openName="breakfastOpen"
                closeName="breakfastClose"
                formData={formData}
                handleChange={handleChange}
              />
              <TimeBlock
                label="Lunch"
                openName="lunchOpen"
                closeName="lunchClose"
                formData={formData}
                handleChange={handleChange}
              />
              <TimeBlock
                label="Dinner"
                openName="dinnerOpen"
                closeName="dinnerClose"
                formData={formData}
                handleChange={handleChange}
              />
            </div>
          </div>

          {/* Meal Limits */}
          <div className="bg-gray-50 rounded-2xl p-6 space-y-4 mt-8">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Meal Order Limits
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Input
                type="number"
                min="0"
                name="dailyMealLimit"
                value={formData.dailyMealLimit}
                onChange={handleChange}
                placeholder="Daily Limit (Per Employee)"
              />

              <Input
                type="number"
                min="0"
                name="breakfastLimit"
                value={formData.breakfastLimit}
                onChange={handleChange}
                placeholder="Breakfast Limit"
              />

              <Input
                type="number"
                min="0"
                name="lunchLimit"
                value={formData.lunchLimit}
                onChange={handleChange}
                placeholder="Lunch Limit"
              />

              <Input
                type="number"
                min="0"
                name="dinnerLimit"
                value={formData.dinnerLimit}
                onChange={handleChange}
                placeholder="Dinner Limit"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6">
            <button
              onClick={resetForm}
              className="px-6 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="px-6 py-2 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition shadow-md"
            >
              {editingId ? "Update Company" : "Save Company"}
            </button>
          </div>
        </div>
      </div>

      {/* TABLE WITH DROPDOWN */}
      <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-orange-500 text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-3"></th>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Cities</th>
              <th className="px-4 py-3 text-right">Employees</th>
              <th className="px-4 py-3">Plan</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-orange-100">
            {filteredCompanies.map((company, index) => {
              const isOpen = expandedRow === company.id;

              return (
                <React.Fragment key={company.id}>
                  <tr className="hover:bg-orange-50 transition-all duration-200">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleRow(company.id)}
                        className={`flex items-center justify-center w-8 h-8 rounded-lg 
  bg-gray-100 hover:bg-orange-100 transition-all duration-200 
  ${isOpen ? "rotate-90 bg-orange-100" : ""}`}
                      >
                        <ChevronRight
                          size={16}
                          className={`text-gray-600 transition-colors duration-200 ${
                            isOpen ? "text-orange-600" : ""
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">
                      {company.name}
                      <div className="text-xs text-gray-500">
                        {company.email}
                      </div>
                    </td>
                    <td className="px-4 py-3">{company.cities}</td>
                    <td className="px-4 py-3 text-right font-medium">
                      {company.employees}
                    </td>
                    <td className="px-4 py-3">{company.subscription}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          company.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {company.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(company)}
                          className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-1.5 rounded-lg transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(company.id)}
                          className="bg-orange-100 hover:bg-orange-200 text-orange-600 text-sm px-4 py-1.5 rounded-lg transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td colSpan="8" className="p-0">
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="bg-gray-50 px-6 py-4 text-sm border-l-4 border-orange-500">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            <Detail
                              label="Breakfast Timing"
                              value={
                                company.breakfastOpen && company.breakfastClose
                                  ? `${company.breakfastOpen} - ${company.breakfastClose}`
                                  : "-"
                              }
                            />

                            <Detail
                              label="Lunch Timing"
                              value={
                                company.lunchOpen && company.lunchClose
                                  ? `${company.lunchOpen} - ${company.lunchClose}`
                                  : "-"
                              }
                            />

                            <Detail
                              label="Dinner Timing"
                              value={
                                company.dinnerOpen && company.dinnerClose
                                  ? `${company.dinnerOpen} - ${company.dinnerClose}`
                                  : "-"
                              }
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 border-t pt-4">
                            <Detail
                              label="Daily Limit"
                              value={company.dailyMealLimit ?? "-"}
                            />
                            <Detail
                              label="Breakfast Limit"
                              value={company.breakfastLimit ?? "-"}
                            />
                            <Detail
                              label="Lunch Limit"
                              value={company.lunchLimit ?? "-"}
                            />
                            <Detail
                              label="Dinner Limit"
                              value={company.dinnerLimit ?? "-"}
                            />
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Input = (props) => (
  <input
    {...props}
    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none transition"
  />
);

const Select = ({ options, ...props }) => (
  <select
    {...props}
    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none transition"
  >
    {options.map((opt) => (
      <option key={opt}>{opt}</option>
    ))}
  </select>
);

const TimeBlock = ({ label, openName, closeName, formData, handleChange }) => (
  <div className="space-y-3">
    <p className="text-sm font-medium text-gray-700">{label}</p>
    <input
      type="time"
      name={openName}
      value={formData[openName]}
      onChange={handleChange}
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
    />
    <input
      type="time"
      name={closeName}
      value={formData[closeName]}
      onChange={handleChange}
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
    />
  </div>
);

const Detail = ({ label, value }) => (
  <div>
    <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
    <p className="font-medium text-gray-800">{value}</p>
  </div>
);

export default Companies;
