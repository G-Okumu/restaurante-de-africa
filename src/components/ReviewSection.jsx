export default function ReviewSection({ reviews }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4">
      <h3 className="text-lg font-semibold">Reviews</h3>

      {reviews.map((review, index) => (
        <div
          key={index}
          className="border-b last:border-b-0 pb-2 last:pb-0 border-green-600"
        >
          <div className="flex justify-between">
            <h4 className="font-medium">{review.reviewer}</h4>
            <span className="text-sm text-slate-600">
              ⭐ {review.rating}
            </span>
          </div>
          <p className="text-slate-700">{review.comment}</p>
        </div>
      ))}

      <div className="pt-4 space-y-2">
        <input
          placeholder="Write a review..."
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
        />
        <button className="bg-primary text-white px-4 py-2 rounded-lg">
          Submit Review
        </button>
      </div>
    </div>
  );
}
