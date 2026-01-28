import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import RestaurantList from "./components/RestaurantList";
import RestaurantDetails from "./components/RestaurantDetails";
import { createNewRestaurant, getRestaurants } from "./api";

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [location, setLocation] = useState({ city: "", country: "" });

  const submit = async () => {
    if (saving) return;

    setSaving(true);

    const toastId = toast.loading("Creating Restaurant........");

    try {
      await createNewRestaurant({
        name,
        avatar,
        menus: [],
        reviews: [],
        location,
      });

      toast.update(toastId, {
        render: "Restaurant created successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      //reset form, this ensures fields default to ""
      setName("");
      setAvatar("");
      setLocation({ city: "", country: "" });

    } catch (error) {
      toast.update(toastId, {
        render: "An error occured while creating the restaurant.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <ToastContainer position="top-center" />

      <div className="max-w-4xl mx-auto p-6 space-y-10">
        {/* Header */}
        <header>
          <h1 className="text-3xl font-bold text-slate-900">Restaurant Explorer</h1>
          <p className="text-slate-500">Discover and manage restaurants</p>
        </header>

        {/* Add Restaurant */}

        {/* Content */}
        {!selectedId ? (
          <>
            <section className="bg-white rounded-xl shadow p-6 space-y-4 max-w-md">
              <h2 className="text-lg font-semibold">Add New Restaurant</h2>

              <input
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Restaurant name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Image URL"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city">City</label>
                  <input
                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    id="city"
                    placeholder="Enter city"
                    value={location.city}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="city">County</label>
                  <input
                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    id="country"
                    placeholder="Enter Country"
                    value={location.country}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <button
                onClick={submit}
                disabled={saving}
                className="w-full bg-blue-700 text-white py-2 rounded-lg font-medium hover:opacity-90">
                {saving ? "Saving..." : "Add Restaurant"}
              </button>
            </section>

            <RestaurantList onSelect={setSelectedId} saving={saving}/>
          </>
        ) : (
          <RestaurantDetails restaurantId={selectedId} onBack={() => setSelectedId(null)} />
        )}
      </div>
    </div>
  );
}
