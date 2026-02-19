import { useState } from "react";

const restaurants = [
  { id: "r1", name: "Spice Garden" },
  { id: "r2", name: "Urban Tadka" },
];

const Menu = () => {
  const [selectedRestaurant, setSelectedRestaurant] = useState("r1");
  const [expandedCombo, setExpandedCombo] = useState(null);

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      restaurantId: "r1",
      name: "Paneer Butter Masala",
      mealType: "Individual",
      price: 250,
    },
    {
      id: 2,
      restaurantId: "r1",
      name: "Family Combo",
      mealType: "Combo",
      price: 699,
      manualItems: "Paneer Butter Masala, Naan, Coke",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    id: null,
    restaurantId: selectedRestaurant,
    name: "",
    mealType: "Individual",
    price: "",
    manualItems: "",
  });

  const filteredItems = menuItems.filter(
    (item) => item.restaurantId === selectedRestaurant
  );

  const individualMeals = filteredItems.filter(
    (item) => item.mealType === "Individual"
  );

  const comboMeals = filteredItems.filter(
    (item) => item.mealType === "Combo"
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      id: null,
      restaurantId: selectedRestaurant,
      name: "",
      mealType: "Individual",
      price: "",
      manualItems: "",
    });
    setIsEditing(false);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.price) return;

    const newItem = {
      ...formData,
      id: isEditing ? formData.id : crypto.randomUUID(),
      price: Number(formData.price),
    };

    if (isEditing) {
      setMenuItems((prev) =>
        prev.map((item) => (item.id === formData.id ? newItem : item))
      );
    } else {
      setMenuItems((prev) => [...prev, newItem]);
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2] p-4">
      <div className="w-full">

        <h1 className="text-lg font-semibold text-gray-800 mb-4">
          Menu Management
        </h1>

        {/* Restaurant Selector */}
        <div className="mb-4">
          <select
            value={selectedRestaurant}
            onChange={(e) => setSelectedRestaurant(e.target.value)}
            className="border border-gray-300 px-3 py-1.5 rounded-md text-xs"
          >
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => {
              resetForm();
              setFormData((prev) => ({ ...prev, mealType: "Individual" }));
              setShowForm(true);
            }}
            className="bg-orange-500 text-white px-3 py-1.5 rounded-md text-xs"
          >
            + Individual
          </button>

          <button
            onClick={() => {
              resetForm();
              setFormData((prev) => ({ ...prev, mealType: "Combo" }));
              setShowForm(true);
            }}
            className="bg-gray-800 text-white px-3 py-1.5 rounded-md text-xs"
          >
            + Combo
          </button>
        </div>

        {/* FORM */}
        {showForm && (
          <div className="bg-white p-4 rounded-lg border mb-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

              <input
                type="text"
                name="name"
                placeholder="Item Name"
                value={formData.name}
                onChange={handleChange}
                className="border px-2 py-1.5 rounded-md text-xs"
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="border px-2 py-1.5 rounded-md text-xs"
              />
            </div>

            {formData.mealType === "Combo" && (
              <div className="mt-3">
                <input
                  type="text"
                  name="manualItems"
                  placeholder="Paneer, Naan, Coke"
                  value={formData.manualItems}
                  onChange={handleChange}
                  className="w-full border px-2 py-1.5 rounded-md text-xs"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowForm(false)}
                className="border px-3 py-1 rounded-md text-xs"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="bg-orange-500 text-white px-3 py-1 rounded-md text-xs"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* INDIVIDUAL */}
        <Section
          title="Individual Meals"
          items={individualMeals}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        {/* COMBO */}
        <Section
          title="Combo Meals"
          items={comboMeals}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          expandedCombo={expandedCombo}
          setExpandedCombo={setExpandedCombo}
        />

      </div>
    </div>
  );
};

const Section = ({
  title,
  items,
  handleEdit,
  handleDelete,
  expandedCombo,
  setExpandedCombo,
}) => (
  <div className="bg-white rounded-lg border shadow-sm mb-6 overflow-hidden">

    <div className="px-4 py-2 border-b">
      <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
    </div>

    <table className="w-full text-xs">
      <tbody>
        {items.map((item, index) => (
          <>
            <tr key={item.id} className="hover:bg-gray-100 transition">
              <td className="px-4 py-2">{index + 1}</td>
              <td className="px-4 py-2 font-medium">{item.name}</td>
              <td className="px-4 py-2">₹ {item.price}</td>
              <td className="px-4 py-2 text-right space-x-2">
                {item.manualItems && (
                  <button
                    onClick={() =>
                      setExpandedCombo(
                        expandedCombo === item.id ? null : item.id
                      )
                    }
                    className="text-[10px] text-blue-600"
                  >
                    View
                  </button>
                )}
                <button
                  onClick={() => handleEdit(item)}
                  className="text-[10px] text-orange-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-[10px] text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>

            {expandedCombo === item.id && item.manualItems && (
              <tr>
                <td colSpan="4" className="px-4 py-2 bg-gray-50">
                  <ul className="list-disc pl-4 text-xs">
                    {item.manualItems.split(",").map((meal, i) => (
                      <li key={i}>{meal.trim()}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            )}
          </>
        ))}
      </tbody>
    </table>

  </div>
);

export default Menu;
