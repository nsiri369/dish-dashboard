function DishCard({ dish, onToggle }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Dish Image */}
      <div className="overflow-hidden">
        <img
          src={dish.imageUrl}
          alt={dish.dishName}
          className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Content */}
      <div className="p-5">

        {/* Dish Name */}
        <h2 className="text-xl font-bold text-gray-800 mb-3">
          {dish.dishName}
        </h2>

        {/* Status */}
        <div className="mb-5">
          {dish.isPublished ? (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
              🟢 Published
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 font-medium">
              🔴 Unpublished
            </span>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => onToggle(dish.dishId)}
          className={`w-full py-3 rounded-xl text-white font-semibold transition duration-300 ${
            dish.isPublished
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {dish.isPublished ? "Unpublish Dish" : "Publish Dish"}
        </button>

      </div>
    </div>
  );
}

export default DishCard;