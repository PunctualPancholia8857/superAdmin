import { useState } from "react";

const MenuDashboard = () => {
  const [foodType, setFoodType] = useState("All");

  const [mealFilter, setMealFilter] = useState("All");
  const [cuisineFilter, setCuisineFilter] = useState("All");
  const [selectedRestaurant, setSelectedRestaurant] = useState("All");

  const menus = [
    // 🟢 VEG ITEMS (6)

    {
      id: 1,
      name: "Masala Dosa",
      meal: "Breakfast",
      cuisine: "South Indian",
      type: "Veg",
      restaurant: "Spice Garden",
      spicy: "Mild",
      status: "Available",
      tag: "Bestseller",
      rating: 4.4,
      price: { full: 120 },
    },
    {
      id: 2,
      name: "Veg Sandwich",
      meal: "Breakfast",
      cuisine: "Indian",
      type: "Veg",
      restaurant: "Urban Tandoor",
      spicy: "Medium",
      status: "Available",
      tag: "",
      rating: 4.1,
      price: { full: 100 },
    },
    {
      id: 3,
      name: "Paneer Butter Masala",
      meal: "Lunch",
      cuisine: "Indian",
      type: "Veg",
      restaurant: "Urban Tandoor",
      spicy: "Medium",
      status: "Available",
      tag: "Chef Special",
      rating: 4.5,
      price: { half: 180, full: 250 },
    },
    {
      id: 4,
      name: "Veg Biryani",
      meal: "Lunch",
      cuisine: "Indian",
      type: "Veg",
      restaurant: "Spice Garden",
      spicy: "Medium",
      status: "Available",
      tag: "",
      rating: 4.3,
      price: { half: 170, full: 220 },
    },
    {
      id: 5,
      name: "Hakka Noodles",
      meal: "Dinner",
      cuisine: "Chinese",
      type: "Veg",
      restaurant: "Dragon Bowl",
      spicy: "Mild",
      status: "Available",
      tag: "",
      rating: 4.2,
      price: { full: 180 },
    },
    {
      id: 6,
      name: "Gulab Jamun",
      meal: "Dessert",
      cuisine: "Indian Sweet",
      type: "Veg",
      restaurant: "Sweet House",
      spicy: "Mild",
      status: "Available",
      tag: "Bestseller",
      rating: 4.6,
      price: { full: 60 },
    },

    // 🔴 NON-VEG ITEMS (6)

    {
      id: 7,
      name: "Egg Bhurji",
      meal: "Breakfast",
      cuisine: "Indian",
      type: "Non-Veg",
      restaurant: "Spice Garden",
      spicy: "Medium",
      status: "Available",
      tag: "",
      rating: 4.2,
      price: { full: 130 },
    },
    {
      id: 8,
      name: "Chicken Sandwich",
      meal: "Breakfast",
      cuisine: "Indian",
      type: "Non-Veg",
      restaurant: "Urban Tandoor",
      spicy: "Mild",
      status: "Available",
      tag: "New",
      rating: 4.3,
      price: { full: 140 },
    },
    {
      id: 9,
      name: "Butter Chicken",
      meal: "Lunch",
      cuisine: "Indian",
      type: "Non-Veg",
      restaurant: "Urban Tandoor",
      spicy: "Medium",
      status: "Available",
      tag: "Bestseller",
      rating: 4.7,
      price: { half: 210, full: 290 },
    },
    {
      id: 10,
      name: "Chicken Biryani",
      meal: "Dinner",
      cuisine: "Indian",
      type: "Non-Veg",
      restaurant: "Spice Garden",
      spicy: "Spicy",
      status: "Available",
      tag: "Chef Special",
      rating: 4.8,
      price: { half: 220, full: 300 },
    },
    {
      id: 11,
      name: "Fish Curry",
      meal: "Dinner",
      cuisine: "Indian",
      type: "Non-Veg",
      restaurant: "Spice Garden",
      spicy: "Spicy",
      status: "Out of Stock",
      tag: "",
      rating: 4.4,
      price: { full: 260 },
    },
    {
      id: 12,
      name: "Chicken Wings",
      meal: "Dinner",
      cuisine: "Chinese",
      type: "Non-Veg",
      restaurant: "Dragon Bowl",
      spicy: "Spicy",
      status: "Available",
      tag: "",
      rating: 4.5,
      price: { full: 240 },
    },
  ];

  const filteredMenus = menus.filter((item) => {
    return (
      (mealFilter === "All" || item.meal === mealFilter) &&
      (cuisineFilter === "All" || item.cuisine === cuisineFilter) &&
      (foodType === "All" || item.type === foodType) &&
      (selectedRestaurant === "All" || item.restaurant === selectedRestaurant)
    );
  });

  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Menu Watchlist</h2>

      {/* Restaurants Providing Food */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Restaurants Providing Food
        </h3>

        <div className="flex flex-wrap gap-3">
          {/* All Button */}
          <button
            onClick={() => setSelectedRestaurant("All")}
            className={`px-3 py-1 text-sm rounded-full border transition ${
              selectedRestaurant === "All"
                ? "bg-gray-800 text-white border-gray-800"
                : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
            }`}
          >
            All
          </button>

          {[...new Set(menus.map((item) => item.restaurant))].map(
            (restaurant, index) => (
              <button
                key={index}
                onClick={() => setSelectedRestaurant(restaurant)}
                className={`px-3 py-1 text-sm rounded-full border transition ${
                  selectedRestaurant === restaurant
                    ? "bg-orange-600 text-white border-orange-600"
                    : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                }`}
              >
                {restaurant}
              </button>
            ),
          )}
        </div>
      </div>

      {/* 🔽 FILTER SECTION */}
      <div className="flex gap-4">
        {/* Meal Dropdown */}
        <select
          value={mealFilter}
          onChange={(e) => setMealFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option>All</option>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Dessert</option>
        </select>

        {/* Cuisine Dropdown */}
        <select
          value={cuisineFilter}
          onChange={(e) => setCuisineFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>All</option>
          <option>Indian</option>
          <option>Chinese</option>
          <option>South Indian</option>
        </select>
      </div>
      {/* Veg / Non-Veg Toggle */}
      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={() => setFoodType("All")}
          className={`px-4 py-2 rounded-full text-sm border transition ${
            foodType === "All"
              ? "bg-gray-800 text-white border-gray-800"
              : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFoodType("Veg")}
          className={`px-4 py-2 rounded-full text-sm border transition ${
            foodType === "Veg"
              ? "bg-green-600 text-white border-green-600"
              : "bg-green-50 text-green-600 border-green-200 hover:bg-green-100"
          }`}
        >
          Veg
        </button>

        <button
          onClick={() => setFoodType("Non-Veg")}
          className={`px-4 py-2 rounded-full text-sm border transition ${
            foodType === "Non-Veg"
              ? "bg-red-600 text-white border-red-600"
              : "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
          }`}
        >
          Non-Veg
        </button>
      </div>

      {/* 📋 MENU LIST */}
      <div className="space-y-4">
        {filteredMenus.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                {/* Name + Veg/Non-Veg */}
                <div className="flex items-center gap-3">
                  <span
                    className={`w-3 h-3 rounded-sm ${
                      item.type === "Veg" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></span>

                  <h4 className="font-semibold text-gray-800">{item.name}</h4>

                  {item.tag && (
                    <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Categories */}
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-1 bg-orange-50 text-orange-600 rounded-full">
                    {item.meal}
                  </span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                    {item.cuisine}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {item.spicy}
                  </span>
                </div>

                {/* Rating */}
                <div className="text-sm text-gray-500">⭐ {item.rating}</div>

                {/* Size Pricing */}
                <div className="text-sm text-gray-700">
                  {item.price.half && `Half: ₹${item.price.half} `}
                  {item.price.full && `Full: ₹${item.price.full}`}
                </div>
              </div>

              {/* Availability */}
              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  item.status === "Available"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuDashboard;
