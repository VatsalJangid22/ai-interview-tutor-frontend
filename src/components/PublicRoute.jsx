import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

export default function PublicRoute({ children }) {
  const { user, loading } = useAuthStore();

  if (loading) return <p>Loading...</p>; // optional spinner

  if (user) return <Navigate to="/" replace />; // redirect if logged in

  return children; // show login/signup if not logged in
}
