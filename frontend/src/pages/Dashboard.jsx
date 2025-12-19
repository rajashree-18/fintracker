import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/Api";
import axios from "axios";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  ShoppingCartIcon ,
  CurrencyRupeeIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    income: 0,
    expense: 0,
    profit: 0,
    events: 0,
  });

  useEffect(() => {
       API.get("/events/stats").then((res) => setStats(res.data))
       .catch((err) => console.error("Error fetching stats:", err));
  }, []);


  const cards = [
    {
      title: "Income",
      value: `₹${stats.income}`,
      color: "text-green-500",
      icon: <CurrencyRupeeIcon className="w-6 h-6" />,
    },
    {
      title: "Expenses",
      value: `₹${stats.expense}`,
      color: "text-red-500",
      icon: <ShoppingCartIcon  className="w-6 h-6" />,
    },
    {
      title: "Profit",
      value: `₹${stats.profit}`,
      color: stats.profit >= 0 ? "text-blue-500" : "text-red-500",
      icon: <ArrowUpIcon className="w-6 h-6" />,
    },
    {
      title: "Events",
      value: stats.events,
      color: "text-yellow-500",
      icon: <CalendarIcon className="w-6 h-6" />,
    },
  ];

  const data = [
    { name: "Income", value: stats.income },
    { name: "Expense", value: stats.expense },
    { name: "Profit", value: stats.profit },
  ];

  const colors = {
    Income: "#4CAF50",
    Expense: "#F44336",
    Profit: stats.profit >= 0 ? "#2196F3" : "#F44336",
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Header + Add Event */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-primary">Dashboard</h2>
        <button
          onClick={() => navigate("/add")}
          className="bg-secondary text-primary font-bold px-3 py-2 text-sm rounded hover:opacity-90 transition"
        >
          + Add Event
        </button>
      </div>

      {/* Cards Grid: 2 per row on mobile, 4 on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white rounded-xl shadow p-4 flex flex-col items-start h-28"
          >
            <div className={`flex items-center gap-2 ${card.color}`}>
              {card.icon}
              <span className="font-semibold">{card.title}</span>
            </div>
            <p className={`text-lg font-bold mt-2 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* BarChart */}
      <div className="mt-6 bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-bold text-primary mb-4">
          Financial Overview
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[entry.name]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
