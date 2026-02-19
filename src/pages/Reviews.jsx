import { useState, useMemo } from "react";

const Reviews = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const [reviews] = useState([
    {
      id: crypto.randomUUID(),
      restaurant: "RoshanRest",
      user: "Amit Sharma",
      rating: 5,
      comment: "Excellent food and quick delivery.",
      createdAt: "2026-02-14",
    },
    {
      id: crypto.randomUUID(),
      restaurant: "TechNova Cafe",
      user: "Priya Mehta",
      rating: 2,
      comment: "Food was cold and late.",
      createdAt: "2026-02-13",
    },
    {
      id: crypto.randomUUID(),
      restaurant: "Urban Bites",
      user: "Rahul Verma",
      rating: 1,
      comment: "Very poor experience.",
      createdAt: "2026-02-10",
    },
  ]);

  // -------- FILTER LOGIC --------
  const filteredReviews =
    activeFilter === "All"
      ? reviews
      : reviews.filter((r) => r.rating === Number(activeFilter));

  // -------- AVERAGE RATING --------
  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    return (
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    ).toFixed(1);
  }, [reviews]);

  const ratingCount = (stars) =>
    reviews.filter((r) => r.rating === stars).length;

  return (
    <div className="min-h-screen bg-[#f8f6f2] p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Reviews Monitoring
          </h1>
          <p className="text-sm text-gray-500">
            Super Admin - View customer feedback across all restaurants
          </p>
        </div>

        {/* KPI Summary */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-orange-100 rounded-xl p-4">
            <p className="text-xs text-gray-500">Total Reviews</p>
            <p className="text-xl font-semibold text-gray-900">
              {reviews.length}
            </p>
          </div>

          <div className="bg-white border border-orange-100 rounded-xl p-4">
            <p className="text-xs text-gray-500">Average Rating</p>
            <p className="text-xl font-semibold text-orange-600">
              {avgRating} ★
            </p>
          </div>

          {[5, 4].map((star) => (
            <div
              key={star}
              className="bg-white border border-orange-100 rounded-xl p-4"
            >
              <p className="text-xs text-gray-500">{star} Star Reviews</p>
              <p className="text-xl font-semibold text-gray-800">
                {ratingCount(star)}
              </p>
            </div>
          ))}
        </div>

        {/* Rating Filter Tabs */}
        <div className="flex gap-3 mb-6">
          {["All", 5, 4, 3, 2, 1].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                activeFilter === filter
                  ? "bg-orange-500 text-white"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {filter === "All" ? "All" : `${filter} ★`}
            </button>
          ))}
        </div>

        {/* Reviews Table */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-x-auto">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-orange-500 text-white uppercase">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Restaurant</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Comment</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-orange-100">
              {filteredReviews.map((review, index) => (
                <tr key={review.id} className="hover:bg-orange-50">
                  <td className="px-4 py-3">{index + 1}</td>

                  <td className="px-4 py-3 font-medium">
                    {review.restaurant}
                  </td>

                  <td className="px-4 py-3">
                    {review.user}
                  </td>

                  <td className="px-4 py-3 text-yellow-500 font-medium">
                    {"★".repeat(review.rating)}
                  </td>

                  <td className="px-4 py-3 truncate max-w-xs">
                    {review.comment}
                  </td>

                  <td className="px-4 py-3">
                    {review.createdAt}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Reviews;
