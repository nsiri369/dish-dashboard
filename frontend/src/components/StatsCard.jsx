function StatsCard({ title, value, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition duration-300">

      <h3 className="text-gray-500 uppercase tracking-wide text-sm">
        {title}
      </h3>

      <p className={`text-5xl font-bold mt-4 ${color}`}>
        {value}
      </p>

    </div>
  );
}

export default StatsCard;