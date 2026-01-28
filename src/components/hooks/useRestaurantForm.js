import { useEffect, useState } from "react";

export function useRestaurantForm(restaurant) {
    const [name, setName] = useState("");
    const [avatar, setAvatar] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");


    useEffect(() => {
        if (restaurant) {
            setName(restaurant.name || "");
            setAvatar(restaurant.avatar || "");
            setCity(restaurant.location?.city || "");
            setCountry(restaurant.location?.country || "");
        }
    }, [restaurant]);

    return {
        name, setName, avatar, setAvatar, city, setCity, country, setCountry
    }
}