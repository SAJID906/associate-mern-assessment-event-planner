import React, { useState, useEffect } from "react";

export default function EventForm({ initial, onSubmit, onCancel, categories }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState(categories[0]);

  // When editing, populate; when no initial, clear
  useEffect(() => {
    if (initial) {
      setTitle(initial.title);
      setDescription(initial.description);
      setDate(initial.date.split("T")[0]);
      setCategory(initial.category);
    } else {
      setTitle("");
      setDescription("");
      setDate("");
      setCategory(categories[0]);
    }
  }, [initial, categories]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !date) return alert("Title and date are required");

    // Pass the data upward
    onSubmit({ title, description, date, category });

    // ✅ If we’re not editing, clear fields immediately
    if (!initial) {
      setTitle("");
      setDescription("");
      setDate("");
      setCategory(categories[0]);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <select
        className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {initial ? "Update" : "Create"}
        </button>
        {initial && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
