import { useMemo, useState } from "react";
import DishCard from "../components/DishCard";
import StatsCard from "../components/StatsCard";
import dishes from "../utils/dummyData";

function Dashboard() {
  // State
  const [dishList, setDishList] = useState(dishes);
  const [searchTerm, setSearchTerm] = useState("");

  // Toggle publish status
  const handleToggle = (id) => {
    const updatedDishes = dishList.map((dish) =>
      dish.dishId === id
        ? { ...dish, isPublished: !dish.isPublished }
        : dish
    );

    setDishList(updatedDishes);
  };

  // Statistics
  const totalDishes = dishList.length;
  const publishedCount = dishList.filter(
    (dish) => dish.isPublished
  ).length;
  const unpublishedCount = totalDishes - publishedCount;

  // Search filter
  const filteredDishes = useMemo(() => {
    return dishList.filter((dish) =>
      dish.dishName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [dishList, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-4xl font-bold text-white">
                🍽️ Dish Dashboard
            </h1>
            <p className="mt-2 text-blue-100">
                Manage, publish and organize your restaurant menu.
            </p>
        </div>
    </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Statistics */}
        <div className="grid gap-6 mb-10 md:grid-cols-3">
          <StatsCard
            title="Total Dishes"
            value={totalDishes}
            color="text-blue-600"
          />

          <StatsCard
            title="Published"
            value={publishedCount}
            color="text-green-600"
          />

          <StatsCard
            title="Unpublished"
            value={unpublishedCount}
            color="text-red-600"
          />
        </div>

        {/* Search */}
        <div className="mb-10">
  <input
    type="text"
    placeholder="🔍 Search dishes..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full bg-white rounded-xl px-5 py-4 shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

        {/* Section Heading */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            All Dishes
          </h2>

          <span className="text-gray-500">
            Showing {filteredDishes.length} of {totalDishes}
          </span>
        </div>

        {/* Dish Cards */}
        {filteredDishes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No dishes found 🍽️
            </h2>

            <p className="text-gray-500 mt-2">
              Try searching with a different name.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.dishId}
                dish={dish}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;