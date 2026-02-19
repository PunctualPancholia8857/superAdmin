import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-orange-50">
      
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Main Section */}
      <div
        className={`flex flex-col transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        } w-full h-screen`}
      >

        {/* Top Bar */}
        <div className="h-16 bg-white shadow px-6 flex items-center shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* MAIN CONTAINER (THIS IS THE FIX) */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Layout;
