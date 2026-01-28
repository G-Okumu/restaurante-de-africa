import RestaurantCard from "./RestaurantCard";
import { useRestaurants } from "./hooks/useRestaurants";

export default function RestaurantList({ onSelect, saving }) {
  const restaurants = useRestaurants(saving);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
