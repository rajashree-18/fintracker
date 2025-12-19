import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";
import { PencilIcon, TrashIcon,ChevronDownIcon } from "@heroicons/react/24/outline";

const ITEMS_PER_PAGE = 5;

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await API.get("/events");
    setEvents(res.data);
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Delete this event permanently?")) return;
    await API.delete(`/events/${id}`);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const [expandedId, setExpandedId] = useState(null);

const toggleExpand = (id) => {
  setExpandedId((prev) => (prev === id ? null : id));
};


  /* 🔍 Search Filter */
  const filteredEvents = useMemo(() => {
    return events.filter((e) =>
      e.eventName.toLowerCase().includes(search.toLowerCase())
    );
  }, [events, search]);

  /* 📄 Pagination */
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const paginatedEvents = filteredEvents.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-4">
        <h2 className="text-xl font-bold text-primary">Events</h2>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search event..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border rounded px-3 py-2 text-sm w-40"
          />

          <button
            onClick={() => navigate("/add")}
            className="bg-secondary text-primary font-bold px-4 py-2 rounded"
          >
            + Add
          </button>
        </div>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Event</th>
              <th className="p-3 text-right">Income</th>
              <th className="p-3 text-right">Expense</th>
              <th className="p-3 text-right">Net</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEvents.map((e) => (
              <tr key={e._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{formatDate(e.date)}</td>
                <td className="p-3 font-medium">{e.eventName}</td>
                <td className="p-3 text-right">
                  ₹{e.totalExpense + e.profit}
                </td>
                <td className="p-3 text-right">₹{e.totalExpense}</td>
                <td
                  className={`p-3 text-right font-bold ${
                    e.profit >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  ₹{Math.abs(e.profit)}
                </td>
                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => navigate(`/edit/${e._id}`)}
                      className="border border-blue-600 text-blue-600 p-2 rounded hover:bg-blue-600 hover:text-white"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteEvent(e._id)}
                      className="border border-red-600 text-red-600 p-2 rounded hover:bg-red-600 hover:text-white"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

  {/* ================= MOBILE EXPANDABLE CARDS ================= */}
<div className="md:hidden space-y-3">
  {paginatedEvents.map((e) => {
    const expanded = expandedId === e._id;

    return (
      <div
        key={e._id}
        className="bg-white rounded-xl shadow border overflow-hidden"
      >
        {/* ===== SUMMARY ROW ===== */}
        <button
          onClick={() => toggleExpand(e._id)}
          className="w-full p-4 flex justify-between items-center text-left"
        >
          <div>
            <p className="text-xs text-gray-500">
              {formatDate(e.date)}
            </p>
            <p className="font-semibold text-primary">
              {e.eventName}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p
              className={`font-bold ${
                e.profit >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              ₹{Math.abs(e.profit)}
            </p>

            {/* Chevron Icon */}
            <ChevronDownIcon
              className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {/* ===== EXPANDED CONTENT ===== */}
        <div
          className={`transition-all duration-300 ease-in-out ${
            expanded
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          <div className="px-4 pb-4 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-gray-500">Income</p>
                <p className="font-medium">
                  ₹{e.totalExpense + e.profit}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Expense</p>
                <p className="font-medium">
                  ₹{e.totalExpense}
                </p>
              </div>

              <div className="col-span-2">
                <p className="text-gray-500">Net</p>
                <p
                  className={`font-bold ${
                    e.profit >= 0
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  ₹{Math.abs(e.profit)}
                  {e.profit >= 0 ? "(Profit)" : "(Loss)"}
                </p>
              </div>
            </div>

            {/* ===== ACTIONS ===== */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => navigate(`/edit/${e._id}`)}
                className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => deleteEvent(e._id)}
                className="flex-1 border border-red-600 text-red-600 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  })}
</div>



      {/* ================= PAGINATION ================= */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span className="px-3 py-1 font-semibold">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
