import React from "react";

export default function EventList({ events, onEdit, onDelete }) {
  if (!events.length) return <p className="text-gray-500">No events yet.</p>;

  return (
    <ul className="space-y-4">
      {events.map((ev) => (
        <li
          key={ev._id}
          className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{ev.title}</h3>
              <p className="text-gray-600">
                {new Date(ev.date).toLocaleDateString()} –{" "}
                <span className="italic">{ev.category}</span>
              </p>
            </div>
            <div className="space-x-2">
              <button
                className="text-blue-600 hover:underline"
                onClick={() => onEdit(ev)}
              >
                Edit
              </button>
              <button
                className="text-red-600 hover:underline"
                onClick={() => onDelete(ev._id)}
              >
                Delete
              </button>
            </div>
          </div>
          {ev.description && (
            <p className="mt-2 text-gray-700">{ev.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
