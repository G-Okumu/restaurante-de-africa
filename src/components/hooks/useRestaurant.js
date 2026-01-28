import { useEffect, useState } from "react";
import { getRestaurant } from "../../api";

export function useRestaurant(restaurantId) {
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        getRestaurant(restaurantId).then(setRestaurant);
    }, [restaurantId]);

    return [restaurant, setRestaurant];
}