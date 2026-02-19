import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

import ForgotPassword from "./pages/ForgetPasword";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Menu";
import Settings from "./pages/Settings";
import Companies from "./pages/Companies";
import Restaurants from "./pages/Restaurants";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import Employees from "./pages/Employees";
import SupportTickets from "./pages/SupportTicket";
import Reviews from "./pages/Reviews";

import RestaurantsOverview from "./components/RestaurantsOverview";
import MenuOverview from "./components/MenuOverview";
import CompaniesOverview from "./components/CompaniesOverview";
import OrdersOverview from "./components/OrdersOverview";

import Layout from "./components/Layout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/reviews" element={<Reviews />} />

              <Route
                path="/restaurants-overview"
                element={<RestaurantsOverview />}
              />
              <Route path="/menu-overview" element={<MenuOverview />} />
              <Route
                path="/companies-overview"
                element={<CompaniesOverview />}
              />
              <Route path="/orders-overview" element={<OrdersOverview />} />

              <Route path="/support-tickets" element={<SupportTickets />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/restaurants" element={<Restaurants />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/reports" element={<Reports />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
