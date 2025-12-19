// StatCard.jsx
import {
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/solid";

export default function StatCard({ title, value, positive }) {
  const iconSize = 28; // You can adjust for bigger icons

  // Choose icon
  let Icon;
  switch (title) {
    case "Income":
      Icon = <CurrencyDollarIcon className="w-7 h-7 text-white" />;
      break;
    case "Expense":
      Icon = <CurrencyDollarIcon className="w-7 h-7 text-white" />;
      break;
    case "Profit":
      Icon = positive ? (
        <ArrowUpIcon className="w-7 h-7 text-white" />
      ) : (
        <ArrowDownIcon className="w-7 h-7 text-white" />
      );
      break;
    case "Events":
      Icon = <CalendarIcon className="w-7 h-7 text-white" />;
      break;
    default:
      Icon = null;
  }

  // Background gradient
  let bgClass = "";
  switch (title) {
    case "Income":
      bgClass = "bg-gradient-to-r from-green-400 to-green-600";
      break;
    case "Expense":
      bgClass = "bg-gradient-to-r from-red-400 to-red-600";
      break;
    case "Profit":
      bgClass = positive
        ? "bg-gradient-to-r from-blue-400 to-blue-600"
        : "bg-gradient-to-r from-gray-400 to-gray-600";
      break;
    case "Events":
      bgClass = "bg-gradient-to-r from-purple-400 to-purple-600";
      break;
  }

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl shadow h-44 text-center text-white p-6 ${bgClass}`}
    >
      {Icon && <div className="mb-3">{Icon}</div>}
      <p className="text-lg font-semibold">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}
