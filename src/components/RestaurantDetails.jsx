import { useState, useEffect } from "react";
import { toast } from "react-toastify";

import Modal from "./Modal";
import { deleteRestaurant, getRestaurant, updateRestaurant } from "../api";
import ReviewSection from "./ReviewSection";
import MenuEditor from "./MenuEditor";

export default function RestaurantDetails({ restaurantId, onBack }) {
  const [restaurant, setRestaurant] = useState(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    getRestaurant(restaurantId).then(setRestaurant);
  }, [restaurantId]);

  useEffect(() => {
    if (restaurant) {
      setName(restaurant.name || "");
      setAvatar(restaurant.avatar || "");
      setCity(restaurant.location?.city || "");
      setCountry(restaurant.location?.country || "");
    }
  }, [restaurant]);

  const save = async () => {
    if (saving) return;

    setSaving(true);
    const toastId = toast.loading("Updating restaurant...");

    try {
      const updated = {
        ...restaurant,
        name,
        avatar,
        location: {
          city,
          country,
        },
      };

      const saved = await updateRestaurant(restaurant.id, updated);

      setRestaurant(saved);
      setOpen(false);

      toast.update(toastId, {
        render: "Restaurant updated successfully!",
        type: "success",
        isLoading: false,
        autoClose: 1000,
      });
    } catch (error) {
      toast.update(toastId, {
        render: "Failed to update restaurant",
        type: "error",
        isLoading: false,
        autoClose: 1000,
      });
    } finally {
      setSaving(false);
    }
  };

  const deleteR = async () => {
    const toastId = toast.loading("Deleting restaurant.......");

    try {
      await deleteRestaurant(restaurant.id);

      toast.update(toastId, {
        render: "Restaurant deleted successfully",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      // go back after successful delete
      onBack();
    } catch (error) {
      toast.update(toastId, {
        render: error,
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    }
  };

  if (!restaurant) {
    return <div className="text-slate-500">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-primary cursor-pointer font-medium hover:underline">
          ← Back to list
        </button>

        <div className="flex flex-row gap-4">
          <button
            onClick={() => setOpen(true)}
            className="text-white text-xs cursor-pointer bg-green-700 p-1.5 rounded">
            Edit Restaurant
          </button>

          <button onClick={deleteR} className="text-white text-xs cursor-pointer bg-red-700 p-1.5 rounded">
            Delete Restaurant
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        <img
          src={restaurant.avatar}
          className="rounded-xl w-full object-cover"
          alt={restaurant.name}
        />

        <div>
          <h2 className="text-2xl font-bold">{restaurant.name}</h2>
          <p className="text-gray-400">
            Country: <span className="text-xs">{restaurant.location.country}</span>
          </p>
          <p className="text-gray-400">
            City: <span className="text-xs">{restaurant.location.city}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MenuEditor restaurant={restaurant} />
        <ReviewSection reviews={restaurant.reviews} />
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h3 className="text-lg font-semibold mb-4">Edit Restaurant</h3>

        <div className="space-y-3">
          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Image URL"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
          />

          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setOpen(false)} className="px-4 py-2 rounded border">
            Cancel
          </button>

          <button
            onClick={save}
            disabled={saving}
            className={`px-4 py-2 rounded text-white ${saving ? "bg-blue-400" : "bg-blue-700"}`}>
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
