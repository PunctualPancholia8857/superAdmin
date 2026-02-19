import { useRef } from "react";
import { useState, useEffect } from "react";

const Restaurants = () => {
  const mealFileInputRef = useRef(null);
  const comboFileInputRef = useRef(null);

  const [restaurants] = useState([
    { id: 1, name: "RoshanRest", city: "Mumbai" },
    { id: 2, name: "SpiceHub", city: "Pune" },
    { id: 3, name: "UrbanBite", city: "Delhi" },
    { id: 4, name: "SouthTreat", city: "Chennai" },
    { id: 5, name: "RoyalTandoor", city: "Jaipur" },
  ]);

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const categories = ["Roti", "Bhaji", "Rice", "Dal", "Salad", "Beverages"];
  const [selectedCategory, setSelectedCategory] = useState("Roti");

  const [meals, setMeals] = useState([
    { id: 1, name: "Plain Roti", category: "Roti", price: 10 },
    { id: 2, name: "Butter Roti", category: "Roti", price: 15 },
    { id: 3, name: "Mix Veg Bhaji", category: "Bhaji", price: 40 },
    { id: 4, name: "Jeera Rice", category: "Rice", price: 50 },
  ]);

  const [combos, setCombos] = useState([]);

  const [mealForm, setMealForm] = useState({
    name: "",
    category: "Roti",
    price: "",
  });

  const [comboForm, setComboForm] = useState({
    name: "",
    price: "",
    description: "",
    items: "",
  });

  const inputStyle =
    "w-full h-8 px-2 text-xs bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500";

  const handleMealChange = (e) => {
    const { name, value } = e.target;
    setMealForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleComboChange = (e) => {
    const { name, value } = e.target;
    setComboForm((prev) => ({ ...prev, [name]: value }));
  };

  const addMeal = () => {
    if (!mealForm.name || !mealForm.price) return;

    setMeals((prev) => [...prev, { ...mealForm, id: crypto.randomUUID() }]);

    setMealForm({ name: "", category: "Roti", price: "" });
  };

  // ---------------- BULK IMPORT FUNCTION ----------------
  const handleBulkImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split("\n").slice(1); // skip header

      const importedMeals = rows
        .map((row) => {
          const [name, category, price] = row.split(",");
          if (!name || !category || !price) return null;

          return {
            id: crypto.randomUUID(),
            name: name.trim(),
            category: category.trim(),
            price: Number(price.trim()),
          };
        })
        .filter(Boolean);

      if (importedMeals.length > 0) {
        setMeals((prev) => [...prev, ...importedMeals]);
      }
    };

    reader.readAsText(file);
  };

  // ---------------- BULK IMPORT COMBOS ----------------
  const [importedCombos, setImportedCombos] = useState([]);

  const handleComboBulkImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text.split("\n").slice(1);

      const parsedCombos = rows
        .map((row) => {
          const [name, price, description, items] = row.split(",");
          if (!name || !price) return null;

          return {
            id: crypto.randomUUID(),
            name: name.trim(),
            price: Number(price.trim()),
            description: description ? description.trim() : "",
            items: items ? items.trim() : "",
          };
        })
        .filter(Boolean);

      setImportedCombos(parsedCombos);
    };

    reader.readAsText(file);
  };

  const addImportedCombos = () => {
    if (importedCombos.length === 0) return;
    setCombos((prev) => [...prev, ...importedCombos]);
    setImportedCombos([]);
  };

  const addCombo = () => {
    if (!comboForm.name || !comboForm.price) return;

    setCombos((prev) => [...prev, { ...comboForm, id: crypto.randomUUID() }]);

    setComboForm({ name: "", price: "", description: "", items: "" });
  };

  const filteredMeals = meals.filter(
    (meal) => meal.category === selectedCategory,
  );

  // ---------------- LOCAL STORAGE ADDITION ----------------

  // Load combos from localStorage on first render
  useEffect(() => {
    const storedCombos = localStorage.getItem("restaurantCombos");
    if (storedCombos) {
      setCombos(JSON.parse(storedCombos));
    }
  }, []);

  // Save combos whenever combos state changes
  useEffect(() => {
    localStorage.setItem("restaurantCombos", JSON.stringify(combos));
  }, [combos]);

  // --------------------------------------------------------

  return (
    <div className="min-h-screen bg-[#f8f6f2] p-4">
      <div className="w-full max-w-6xl">
        {!selectedRestaurant && (
          <>
            <h1 className="text-lg font-semibold mb-4">Restaurants</h1>

            <div className="grid md:grid-cols-3 gap-4">
              {restaurants.map((res) => (
                <div
                  key={res.id}
                  onClick={() => setSelectedRestaurant(res)}
                  className="bg-white p-4 rounded-lg shadow-sm border border-orange-100 hover:shadow-md transition cursor-pointer"
                >
                  <h2 className="text-sm font-semibold">{res.name}</h2>
                  <p className="text-xs text-gray-500">{res.city}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedRestaurant && (
          <>
            <button
              onClick={() => setSelectedRestaurant(null)}
              className="mb-3 text-xs text-orange-600 hover:underline"
            >
              ← Back
            </button>

            <h1 className="text-lg font-semibold mb-4">
              {selectedRestaurant.name} - Menu
            </h1>

            <div className="flex gap-2 mb-4 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 text-xs rounded-full transition ${
                    selectedCategory === cat
                      ? "bg-orange-500 text-white"
                      : "bg-white border border-orange-200 text-orange-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100 mb-4">
              <h2 className="text-sm font-semibold mb-3">
                {selectedCategory} Items
              </h2>

              <ul className="space-y-1 text-xs">
                {filteredMeals.map((meal) => (
                  <li
                    key={meal.id}
                    className="flex justify-between border-b pb-1"
                  >
                    <span>{meal.name}</span>
                    <span>₹{meal.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100 mb-4">
              <h2 className="text-sm font-semibold mb-3">
                Add Individual Meal
              </h2>

              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Meal Name"
                  value={mealForm.name}
                  onChange={handleMealChange}
                  className={inputStyle}
                />

                <select
                  name="category"
                  value={mealForm.category}
                  onChange={handleMealChange}
                  className={inputStyle}
                >
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={mealForm.price}
                  onChange={handleMealChange}
                  className={inputStyle}
                />
              </div>

              <button
                onClick={addMeal}
                className="mt-3 bg-orange-500 text-white px-3 py-1.5 rounded-md text-xs"
              >
                Add Meal
              </button>

              {/* -------- BULK IMPORT -------- */}
              <div className="mt-4 border-t pt-3">
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Bulk Import Meals (CSV)
                </label>

                <button
                  onClick={() => mealFileInputRef.current.click()}
                  className="bg-orange-500 text-white px-3 py-1.5 rounded-md text-xs"
                >
                  Bulk Import Meals
                </button>

                <input
                  type="file"
                  accept=".csv"
                  ref={mealFileInputRef}
                  onChange={handleBulkImport}
                  className="hidden"
                />

                <p className="text-[10px] text-gray-500 mt-2">
                  CSV format: name,category,price
                </p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-orange-100">
              <h2 className="text-sm font-semibold mb-3">Combo Meals</h2>

              <div className="grid md:grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Combo Name"
                  value={comboForm.name}
                  onChange={handleComboChange}
                  className={inputStyle}
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={comboForm.price}
                  onChange={handleComboChange}
                  className={inputStyle}
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  value={comboForm.description}
                  onChange={handleComboChange}
                  className="w-full md:col-span-2 h-16 px-2 py-1 text-xs bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500"
                />

                <input
                  type="text"
                  name="items"
                  placeholder="Items (dal, rice...)"
                  value={comboForm.items}
                  onChange={handleComboChange}
                  className="w-full md:col-span-2 h-8 px-2 text-xs bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <button
                onClick={addCombo}
                className="bg-orange-500 text-white px-3 py-1.5 rounded-md text-xs"
              >
                Add Combo
              </button>

              {/* -------- BULK IMPORT COMBOS -------- */}
              <div className="mt-4 border-t pt-3">
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Bulk Import Combos (CSV)
                </label>

                <button
                  onClick={() => comboFileInputRef.current.click()}
                  className="bg-orange-500 text-white px-3 py-1.5 rounded-md text-xs"
                >
                  Bulk Import Combos
                </button>

                <input
                  type="file"
                  accept=".csv"
                  ref={comboFileInputRef}
                  onChange={handleComboBulkImport}
                  className="hidden"
                />

                <p className="text-[10px] text-gray-500 mt-2">
                  CSV format: name,price,description,items
                </p>

                {importedCombos.length > 0 && (
                  <button
                    onClick={addImportedCombos}
                    className="mt-2 bg-orange-600 text-white px-3 py-1.5 rounded-md text-xs"
                  >
                    Add Imported Combos
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-3">
                {combos.map((combo) => (
                  <div
                    key={combo.id}
                    className="border rounded-md p-3 bg-gray-50"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="text-xs font-semibold">{combo.name}</h3>
                      <span className="text-sm font-semibold text-orange-600">
                        ₹{combo.price}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 mb-2">
                      {combo.description}
                    </p>

                    <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
                      {combo.items.split(",").map((item, index) => (
                        <li key={index}>{item.trim()}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
