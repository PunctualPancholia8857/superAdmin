import { useState } from "react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleProfileUpdate = () => {
    alert("Profile updated successfully!");
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    alert("Super Admin password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleClearOrders = () => {
    const confirmAction = window.confirm(
      "Are you sure you want to clear all orders?"
    );
    if (confirmAction) {
      alert("All orders cleared.");
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-orange-600">
            System Settings
          </h1>
          <p className="text-sm text-orange-500">
            Configure system preferences and administrative controls
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Admin Profile */}
          <div className="bg-white border border-orange-200 rounded-2xl p-6 shadow-md">
            <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-5">
              Admin Profile
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Admin Name"
                className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <button
                onClick={handleProfileUpdate}
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg shadow-sm w-full transition"
              >
                Update Profile
              </button>
            </div>
          </div>

          {/* Change Super Admin Password */}
          <div className="bg-white border border-orange-200 rounded-2xl p-6 shadow-md">
            <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-5">
              Change Super Admin Password
            </h2>

            <div className="space-y-4">
              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-orange-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <button
                onClick={handlePasswordChange}
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg shadow-sm w-full transition"
              >
                Change Password
              </button>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white border border-orange-200 rounded-2xl p-6 shadow-md">
            <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-5">
              Appearance
            </h2>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">Enable Dark Mode</span>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
                  darkMode ? "bg-orange-500" : "bg-orange-200"
                }`}
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                    darkMode ? "translate-x-7" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white border border-orange-200 rounded-2xl p-6 shadow-md">
            <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-5">
              Notifications
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex items-center justify-between">
                <span className="text-gray-700">
                  Email Notifications
                </span>

                <button
                  onClick={() => setEmailNotifications(!emailNotifications)}
                  className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
                    emailNotifications ? "bg-orange-500" : "bg-orange-200"
                  }`}
                >
                  <div
                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                      emailNotifications ? "translate-x-7" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-700">
                  Order Alerts
                </span>

                <button
                  onClick={() => setOrderAlerts(!orderAlerts)}
                  className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
                    orderAlerts ? "bg-orange-500" : "bg-orange-200"
                  }`}
                >
                  <div
                    className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                      orderAlerts ? "translate-x-7" : ""
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

          {/* System Controls */}
          <div className="bg-white border border-red-300 rounded-2xl p-6 shadow-md md:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide mb-5 text-red-600">
              System Controls
            </h2>

            <button
              onClick={handleClearOrders}
              className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg shadow-sm w-full transition"
            >
              Clear All Orders
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Settings;
