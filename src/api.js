const BASE_URL = "https://6971b05132c6bacb12c42b49.mockapi.io/api/v1/";

export const getRestaurants = () => {
    return fetch(`${BASE_URL}/restaurants`)
        .then((response) => response.json())
}

export const getRestaurant = (id) => fetch(`${BASE_URL}/restaurants/${id}`)
    .then((response) => response.json());


export const createNewRestaurant = (data) => {
    return fetch(`${BASE_URL}/restaurants`, {
        method: "POST",
        // error was in header instead of headers thus why it wasn't mapping data correctly
        headers:  {'content-type':'application/json'},
        body: JSON.stringify(data)
    }).then(res => {
        if (res.ok) {
            return res.json();
        }
    })
}

export default function githbTutorial(){ return ""};

export const updateRestaurant = (restaurantId, data) => {
    return fetch(`${BASE_URL}/restaurants/${restaurantId}`, {
        method: "PUT",
        headers:  {'content-type':'application/json'},
        body: JSON.stringify(data)
    }).then(res => {
        if (res.ok) {
            return res.json();
        }
    })
}

export const deleteRestaurant = (restaurantId) => {
  return fetch(`${BASE_URL}/restaurants/${restaurantId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  }).then((res) => {
    if (!res.ok) {
      throw new Error("Failed to delete restaurant");
    }
    return res.json();
  });
};

export const addReview = (restaurantId, reviewData) => {
    return fetch(`${BASE_URL}/restaurants/${restaurantId}/reviews`, {
        method: "POST",
        headers:  {'content-type':'application/json'},
        body: JSON.stringify(reviewData)
    }).then(res => {
        if (res.ok) {
            throw new Error("Failed to add review");
        }
        return res.json();
    });
}

export default function githbTutorial2(){ return ""};
