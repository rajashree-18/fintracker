import { Link } from "react-router-dom";
import { useState } from "react";
import { HomeIcon, CalendarIcon, WalletIcon  } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const [open, setOpen] = useState(false);
const navigate=useNavigate()
  return (
    <nav className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-3 flex items-center justify-between">

        {/* Logo aligned to left */}
        {/* <h1 className="font-bold text-lg">
          Expense Tracker
        </h1> */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={()=> navigate("/")}>
      <WalletIcon className="w-6 h-6 text-white" />
      <span className="font-bold text-lg text-white">FinTracker</span>
    </div>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-6">
          <Link to="/" className="flex items-center gap-1 hover:text-secondary">
            <HomeIcon className="w-5 h-5" /> Dashboard
          </Link>
          <Link to="/events" className="flex items-center gap-1 hover:text-secondary">
            <CalendarIcon className="w-5 h-5" /> Events
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-primary border-t border-primary/30">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-3 hover:bg-secondary hover:text-primary"
          >
            <HomeIcon className="w-5 h-5" /> Dashboard
          </Link>
          <Link
            to="/events"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-3 hover:bg-secondary hover:text-primary"
          >
            <CalendarIcon className="w-5 h-5" /> Events
          </Link>
        </div>
      )}
    </nav>
  );
}
