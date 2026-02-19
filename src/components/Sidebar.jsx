import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Building2,
  Store,
  Package,
  LifeBuoy,
  Star,
  Users,
  Settings,
  LogOut,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = ({ collapsed }) => {
  const [openSections, setOpenSections] = useState({
    business: true,
    operations: false,
    system: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const businessItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Companies", path: "/companies", icon: Building2 },
    { name: "Employees", path: "/employees", icon: Users },
    { name: "Restaurants", path: "/restaurants", icon: Store },
    { name: "Menu", path: "/menu", icon: Package },
  ];

  // ✅ Corrected path here
  const operationItems = [
    { name: "Support Tickets", path: "/support-tickets", icon: LifeBuoy, badge: 4 },
    { name: "Reviews", path: "/reviews", icon: Star, badge: 7 },
  ];

  const systemItems = [
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  const renderNavItem = (item, index) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={index}
        to={item.path}
        className={({ isActive }) =>
          `group flex items-center justify-between px-3 py-2 rounded-lg transition ${
            isActive
              ? "bg-white/5 text-white"
              : "hover:bg-white/5 hover:text-white"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <div className="flex items-center gap-3">
              <Icon
                size={18}
                className={
                  isActive
                    ? "text-orange-500"
                    : "text-gray-400 group-hover:text-orange-400"
                }
              />
              {!collapsed && (
                <span className="text-sm font-medium">{item.name}</span>
              )}
            </div>

            {!collapsed && item.badge && (
              <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const renderSection = (title, key, items) => (
    <div className="mb-6">
      {!collapsed && (
        <button
          onClick={() => toggleSection(key)}
          className="w-full flex items-center justify-between text-xs uppercase text-gray-500 mb-3 tracking-wider hover:text-white transition"
        >
          {title}
          <ChevronDown
            size={16}
            className={`transition-transform ${
              openSections[key] ? "rotate-180" : ""
            }`}
          />
        </button>
      )}

      <div
        className={`space-y-2 overflow-hidden transition-all duration-300 ${
          collapsed ? "max-h-fit" : openSections[key] ? "max-h-96" : "max-h-0"
        }`}
      >
        {items.map(renderNavItem)}
      </div>
    </div>
  );

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-[#1c1917] to-[#111827] text-gray-300 p-4 flex flex-col justify-between transition-all duration-300 ease-in-out ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-xl">
            <Building2 size={20} className="text-white" />
          </div>

          {!collapsed && (
            <h1 className="text-lg font-semibold text-white">TekMeals</h1>
          )}
        </div>

        {renderSection("Business", "business", businessItems)}
        {renderSection("Operations", "operations", operationItems)}
        {renderSection("System", "system", systemItems)}
      </div>

      <div className="border-t border-white/5 pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-500 transition">
          <LogOut size={18} />
          {!collapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
