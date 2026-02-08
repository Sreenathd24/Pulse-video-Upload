import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, authResolved } = useAuth();
  if (!authResolved) {
    return (
      <div className="app-loading" aria-busy="true">
        <p>Loading…</p>
      </div>
    );
  }
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
