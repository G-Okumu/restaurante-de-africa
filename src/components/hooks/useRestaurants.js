import { useEffect, useState } from "react";
import { getRestaurants } from "../../api";

export function  useRestaurants(saving){
    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        getRestaurants().then(setRestaurants);
    }, [saving]);

    return restaurants;
}