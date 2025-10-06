import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api.js";
import useAuthStore from "../store/authStore.js";
import { useToast } from "../components/ToastProvider";

export default function Login() {
  const { notify } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });
      setUser(res.data.user); // store user in Zustand
      navigate("/"); // redirect to home
    } catch (err) {
      const msg = err?.data?.message || err.message || "Login failed!";
      setError(msg);
      notify(msg, { type: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm border border-gray-100"
      >
        <h2 className="text-lg sm:text-xl font-bold mb-4">Login</h2>

        {error && (
          <div className="mb-3 p-3 border border-red-200 bg-red-50 text-red-700 rounded text-sm">{error}</div>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm mt-3 text-center">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
