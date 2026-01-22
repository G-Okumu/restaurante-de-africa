export default function MenuEditor({ restaurant }) {
  const menus = restaurant.menus || [];

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Menu</h3>

      {menus.length === 0 ? (
        <p className="text-slate-500">No menu items yet.</p>
      ) : (
        <ul className="divide-y">
          {menus.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between py-3"
            >
              <span className="text-slate-500 font-bold">{item.name}</span>
              <span className="text-slate-400 font-semibold">
                KES {item.price}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
