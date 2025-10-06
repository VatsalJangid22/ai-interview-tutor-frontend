import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuthStore from "../store/authStore";
import API from "../services/api.js";

export default function Header() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      // Call backend to clear the HTTP-only cookie
      await API.post("/auth/logout");
    } catch (err) {
      console.error("Logout API failed:", err);
      // still proceed to clear local state
    } finally {
      logout();          // clear Zustand store
      navigate("/login"); // redirect to login
    }
  };

  return (
    <header className="bg-gray-100 border-b sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-lg sm:text-xl font-bold text-gray-900">AI Interview Tutor</Link>
          <div className="flex items-center gap-2">
            <nav className="hidden sm:flex gap-3 items-center">
              <Link className="text-sm text-gray-700 hover:text-gray-900" to="/">Home</Link>
              <Link className="text-sm text-gray-700 hover:text-gray-900" to="/chat">Chat</Link>
              <button
                onClick={handleLogout}
                className="ml-2 px-3 py-1.5 rounded bg-gray-900 text-white hover:bg-gray-800"
              >
                Logout
              </button>
            </nav>
            <button
              className="sm:hidden p-2 rounded hover:bg-gray-200"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
              <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
              <span className="block w-5 h-0.5 bg-gray-800" />
            </button>
          </div>
        </div>
        {open && (
          <div className="sm:hidden mt-2 border-t pt-2 flex flex-col gap-2">
            <Link className="text-sm text-gray-700 hover:text-gray-900" to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link className="text-sm text-gray-700 hover:text-gray-900" to="/chat" onClick={() => setOpen(false)}>Chat</Link>
            <button
              onClick={() => { setOpen(false); handleLogout(); }}
              className="px-3 py-1.5 rounded bg-gray-900 text-white hover:bg-gray-800 w-max"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
