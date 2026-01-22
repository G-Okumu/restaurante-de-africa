export default function RestaurantCard({ restaurant, onSelect }) {
  return (
    <div
      className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer overflow-hidden"
    >
      <img
        src={restaurant.avatar}
        alt={restaurant.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold text-xs pb-4">{restaurant.name}</h2>

        <button onClick={() => onSelect(restaurant.id)} className="text-xs bg-blue-600 p-1.5 rounded text-white">View more details</button>
      </div>

      
    </div>
  );
}
