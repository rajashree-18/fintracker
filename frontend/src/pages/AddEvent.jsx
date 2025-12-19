import { useState } from "react";
import API from "../services/Api";
import { useNavigate } from "react-router-dom";

export default function AddEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    eventName: "",
    date: "",
    income: "",
    chef: "",
    helpers: "",
    groceries: "",
    transport: "",
    others: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Preview calculation
  const totalExpense =
    Number(form.chef || 0) +
    Number(form.helpers || 0) +
    Number(form.groceries || 0) +
    Number(form.transport || 0) +
    Number(form.others || 0);

  const profit = Number(form.income || 0) - totalExpense;

  const submit = async () => {
    if (!form.eventName || !form.income) {
      alert("Event name and income are required");
      return;
    }

    await API.post("/events", {
      eventName: form.eventName,
      date: form.date,
      income: 
      {
        total:Number(form.income)
      },
      expenses: {
        chef: Number(form.chef),
        helpers: Number(form.helpers),
        groceries: Number(form.groceries),
        transport: Number(form.transport),
        others: Number(form.others)
      }
    });

    alert("Event added successfully");
    navigate("/events");
  };

return (
  <div className="h-screen overflow-hidden flex justify-center items-center px-4">
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg flex flex-col h-[90vh]">

      {/* 🔒 TITLE */}
      <div className="flex-shrink-0 bg-white p-6 border-b">
        <h2 className="text-2xl font-bold text-primary">
          Add New Event
        </h2>
      </div>

      {/* 🔽 SCROLLING INPUTS */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">

        <input name="eventName" placeholder="Event Name" className="input" onChange={handleChange} />
        <input type="date" name="date" className="input" onChange={handleChange} />
        <input type="number" name="income" placeholder="Total Income (₹)" className="input" onChange={handleChange} />

        <hr />

        <h3 className="font-semibold text-primary">Expenses</h3>

        <input name="chef" placeholder="Chef Cost" type="number" className="input" onChange={handleChange} />
        <input name="helpers" placeholder="Helpers Cost" type="number" className="input" onChange={handleChange} />
        <input name="groceries" placeholder="Groceries Cost" type="number" className="input" onChange={handleChange} />
        <input name="transport" placeholder="Transport Cost" type="number" className="input" onChange={handleChange} />
        <input name="others" placeholder="Other Expenses" type="number" className="input" onChange={handleChange} />

      </div>

      {/* 📊 FIXED TOTALS */}
      <div className="flex-shrink-0 bg-secondary/20 p-4 border-t">
        <div className="flex justify-between text-sm">
          <span>Total Expense</span>
          <span className="font-bold">₹{totalExpense}</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span>Estimated Profit</span>
          <span
            className={`font-bold ${
              profit >= 0 ? "text-green-700" : "text-red-700"
            }`}
          >
            ₹{profit}
          </span>
        </div>
      </div>

      {/* 💾 FIXED SAVE */}
      <div className="flex-shrink-0 bg-white p-6 border-t">
        <button
          onClick={submit}
          className="w-full bg-secondary text-primary font-bold py-3 rounded-xl hover:opacity-90"
        >
          Save Event
        </button>
      </div>

    </div>
  </div>
);



}
