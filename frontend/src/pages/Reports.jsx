import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import axios from "axios";

export default function Reports() {
  const [stats, setStats] = useState({
    income: 0,
    expense: 0,
    profit: 0,
    events: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/events/stats")
      .then((res) => {
        console.log(res.data)
        setStats(res.data);
      })
      .catch((err) => {
        console.error("Error fetching stats:", err);
      });
  }, []);
console.log("statsssts",stats)
  // ✅ Convert stats object → array for Recharts
  const data = [
    { name: "Income", value: stats.income },
    { name: "Expense", value: stats.expense },
    { name: "Profit", value: stats.profit },
  ];

  const colors = {
    Income: "#4CAF50",   // green
    Expense: "#F44336",  // red
    Profit: stats.profit >= 0 ? "#2196F3" : "#F44336", // blue/red
  };

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl font-bold text-primary mb-4">
        Financial Overview
      </h2>

      <div className="bg-white p-4 rounded shadow">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value">
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[entry.name]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
