import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/Api";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    eventName: "",
    date: "",
    income: 0,
    chef: 0,
    helpers: 0,
    groceries: 0,
    transport: 0,
    others: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/events/${id}`).then((res) => {
      const e = res.data;

      setForm({
        eventName: e.eventName || "",
        date: e.date?.slice(0, 10) || "",
        income: Number(e.income?.total || 0),
        chef: Number(e.expenses?.chef || 0),
        helpers: Number(e.expenses?.helpers || 0),
        groceries: Number(e.expenses?.groceries || 0),
        transport: Number(e.expenses?.transport || 0),
        others: Number(e.expenses?.others || 0),
      });

      setLoading(false);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: Number(value) || value });
  };

  const totalExpense =
    form.chef +
    form.helpers +
    form.groceries +
    form.transport +
    form.others;

  const profit = form.income - totalExpense;

  const submit = async () => {
    await API.put(`/events/${id}`, {
      eventName: form.eventName,
      date: form.date,
      income: {
        total: form.income,
      },
      expenses: {
        chef: form.chef,
        helpers: form.helpers,
        groceries: form.groceries,
        transport: form.transport,
        others: form.others,
      },
    });

    alert("Event updated successfully");
    navigate("/events");
  };

  const deleteEvent = async () => {
    if (!window.confirm("Delete this event permanently?")) return;

    await API.delete(`/events/${id}`);
    alert("Event deleted");
    navigate("/events");
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="h-screen overflow-hidden flex justify-center items-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg flex flex-col h-[90vh]">

        {/* 🔒 TITLE */}
        <div className="flex-shrink-0 bg-white p-6 border-b">
          <h2 className="text-2xl font-bold text-primary">Edit Event</h2>
        </div>

        {/* 🔽 SCROLLABLE FORM */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          <input
            name="eventName"
            value={form.eventName}
            onChange={handleChange}
            className="input"
            placeholder="Event Name"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="input"
          />

          <input
            type="number"
            name="income"
            value={form.income}
            onChange={handleChange}
            className="input"
            placeholder="Income"
          />

          <hr />

          <h3 className="font-semibold text-primary">Expenses</h3>

          <input name="chef" type="number" placeholder="Chef" className="input" onChange={handleChange} value={form.chef} />
          <input name="helpers" type="number" placeholder="Helpers" className="input" onChange={handleChange} value={form.helpers} />
          <input name="groceries" type="number" placeholder="Groceries" className="input" onChange={handleChange} value={form.groceries} />
          <input name="transport" type="number" placeholder="Transport" className="input" onChange={handleChange} value={form.transport} />
          <input name="others" type="number" placeholder="Others" className="input" onChange={handleChange} value={form.others} />

        </div>

        {/* 📊 FIXED TOTALS */}
        <div className="flex-shrink-0 bg-secondary/20 p-4 border-t">
          <div className="flex justify-between text-sm">
            <span>Total Expense</span>
            <span className="font-bold">₹{totalExpense}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span>Net</span>
            <span
              className={`font-bold ${
                profit >= 0 ? "text-green-700" : "text-red-700"
              }`}
            >
              ₹{Math.abs(profit)}
              <span className="ml-1 text-xs">
                {profit >= 0 ? "(Profit)" : "(Loss)"}
              </span>
            </span>
          </div>
        </div>

        {/* 💾 ACTIONS */}
        <div className="flex-shrink-0 bg-white p-6 border-t space-y-2">
          <button
            onClick={submit}
            className="w-full bg-secondary text-primary font-bold py-3 rounded-xl"
          >
            Update Event
          </button>

          <button
            onClick={deleteEvent}
            className="w-full border border-red-600 text-red-600 py-2 rounded-xl"
          >
            Delete Event
          </button>
        </div>

      </div>
    </div>
  );
}
