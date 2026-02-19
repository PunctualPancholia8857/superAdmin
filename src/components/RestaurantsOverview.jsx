import { useState } from "react";
import Tooltip from "../components/ToolTip";

const RestaurantsOverview = () => {
  const [selectedCity, setSelectedCity] = useState("All");

  const restaurants = [
    {
      id: 1,
      name: "Spice Garden",
      city: "Mumbai",
      tag: "Premium",
      rating: 4.6,
      orders: 42,
      revenue: 18500,
      status: "Active",
      alert: "High Demand",
    },
    {
      id: 2,
      name: "Urban Tandoor",
      city: "Pune",
      tag: "Bestseller",
      rating: 4.3,
      orders: 28,
      revenue: 11200,
      status: "Active",
      alert: "",
    },
    {
      id: 3,
      name: "Dragon Bowl",
      city: "Bangalore",
      tag: "Chinese Special",
      rating: 4.5,
      orders: 35,
      revenue: 15400,
      status: "Active",
      alert: "",
    },
    {
      id: 4,
      name: "Royal Biryani",
      city: "Delhi",
      tag: "Top Rated",
      rating: 4.8,
      orders: 55,
      revenue: 26400,
      status: "Active",
      alert: "",
    },
    {
      id: 5,
      name: "Sweet House",
      city: "Nashik",
      tag: "Desserts",
      rating: 4.2,
      orders: 18,
      revenue: 8200,
      status: "Active",
      alert: "",
    },
    {
      id: 6,
      name: "Coastal Kitchen",
      city: "Mumbai",
      tag: "Seafood",
      rating: 4.4,
      orders: 30,
      revenue: 15000,
      status: "Active",
      alert: "",
    },
    {
      id: 7,
      name: "Burger Point",
      city: "Pune",
      tag: "Fast Food",
      rating: 4.1,
      orders: 22,
      revenue: 9500,
      status: "Active",
      alert: "",
    },
    {
      id: 8,
      name: "Tandoori Flames",
      city: "Delhi",
      tag: "North Indian",
      rating: 4.7,
      orders: 48,
      revenue: 21000,
      status: "Active",
      alert: "",
    },
    {
      id: 9,
      name: "Pizza Hub",
      city: "Bangalore",
      tag: "Italian",
      rating: 4.3,
      orders: 29,
      revenue: 13400,
      status: "Active",
      alert: "",
    },
    {
      id: 10,
      name: "Green Bites",
      city: "Mumbai",
      tag: "Healthy",
      rating: 4.5,
      orders: 33,
      revenue: 16200,
      status: "Active",
      alert: "",
    },
    {
      id: 11,
      name: "Cafe Aroma",
      city: "Pune",
      tag: "Cafe",
      rating: 4.2,
      orders: 20,
      revenue: 8700,
      status: "Active",
      alert: "",
    },
    {
      id: 12,
      name: "BBQ Nation",
      city: "Delhi",
      tag: "Grill",
      rating: 4.6,
      orders: 40,
      revenue: 19800,
      status: "Active",
      alert: "",
    },
    {
      id: 13,
      name: "Noodle Express",
      city: "Bangalore",
      tag: "Asian",
      rating: 4.4,
      orders: 31,
      revenue: 14000,
      status: "Active",
      alert: "",
    },
    {
      id: 14,
      name: "Punjabi Dhaba",
      city: "Nashik",
      tag: "Traditional",
      rating: 4.3,
      orders: 24,
      revenue: 10200,
      status: "Active",
      alert: "",
    },
    {
      id: 15,
      name: "Sushi World",
      city: "Mumbai",
      tag: "Japanese",
      rating: 4.7,
      orders: 38,
      revenue: 22500,
      status: "Active",
      alert: "",
    },
  ];

  const filteredRestaurants = restaurants.filter(
    (restaurant) => selectedCity === "All" || restaurant.city === selectedCity,
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">
          Restaurant Watchlist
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
        {filteredRestaurants.map((restaurant, index) => (
          <div
            key={restaurant.id}
            className={`bg-white rounded-xl p-4 shadow-sm 
        border border-gray-200
        hover:shadow-md transition-shadow duration-200
        ${
          restaurant.status === "Active"
            ? "border-l-4 border-l-green-500"
            : "border-l-4 border-l-yellow-500"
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
                      {restaurant.name}
                    </h4>

                    <span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-700 rounded-full">
                      {restaurant.city}
                    </span>

                    <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">
                      {restaurant.tag}
                    </span>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Tooltip text="Average customer rating">
                      <div className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        ⭐ {restaurant.rating}
                      </div>
                    </Tooltip>

                    <Tooltip text="Total orders today">
                      <div className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        📦 {restaurant.orders}
                      </div>
                    </Tooltip>

                    <Tooltip text="Total revenue today">
                      <div className="px-2.5 py-1 bg-green-50 text-green-700 rounded-md text-xs">
                        💰 ₹{restaurant.revenue.toLocaleString()}
                      </div>
                    </Tooltip>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col items-end gap-2">
                <span className="px-3 py-0.5 text-xs font-medium bg-green-100 text-green-600 rounded-full">
                  {restaurant.status}
                </span>

                {restaurant.alert && (
                  <span className="px-3 py-0.5 text-xs font-medium bg-red-100 text-red-600 rounded-full">
                    {restaurant.alert}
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

export default RestaurantsOverview;
