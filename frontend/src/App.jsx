import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import EventsList from "./pages/EventsList";
import EditEvent from "./pages/EditEvent";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddEvent />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/edit/:id" element={<EditEvent />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  );
}
