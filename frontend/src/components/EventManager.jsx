import React, { useState, useEffect } from "react";
import axios from "axios";
import EventForm from "./EventForm";
import EventList from "./EventList";

const API = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";
export const CATEGORIES = ["work", "personal", "other"];

export default function EventManager() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  async function load(category = filter) {
    setLoading(true);
    const res = await axios.get(`${API}/events`, {
      params: category ? { category } : {},
    });
    setEvents(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [filter]);

  async function createEvent(data) {
    await axios.post(`${API}/events`, data);
    load();
  }

  async function updateEvent(id, data) {
    await axios.put(`${API}/events/${id}`, data);
    setEditing(null);
    load();
  }

  async function deleteEvent(id) {
    await axios.delete(`${API}/events/${id}`);
    load();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Event Planner
      </h1>

      {/* Filter */}
      <div className="flex justify-center mb-8">
        <select
          className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Grid Layout */}
      <div className="grid gap-10 md:grid-cols-2">
        {/* Create / Edit */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            {editing ? "Edit Event" : "Create Event"}
          </h2>
          <EventForm
            categories={CATEGORIES}
            initial={editing}
            onSubmit={(data) =>
              editing ? updateEvent(editing._id, data) : createEvent(data)
            }
            onCancel={() => setEditing(null)}
          />
        </div>

        {/* Event List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Events</h2>
          {loading ? (
            <p className="text-gray-500">Loading…</p>
          ) : (
            <EventList
              events={events}
              onEdit={setEditing}
              onDelete={deleteEvent}
            />
          )}
        </div>
      </div>
    </div>
  );
}
