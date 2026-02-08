import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hasPermission } from "../utils/hasPermission";

export default function RoleRoute({ roles }) {
  const { user, authResolved } = useAuth();
  if (!authResolved) return null;
  return hasPermission(user?.role, roles) ? <Outlet /> : <Navigate to="/" replace />;
}
