import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hasPermission, CAN_ACCESS_ADMIN } from "../utils/hasPermission";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      {hasPermission(user?.role, CAN_ACCESS_ADMIN) && <Link to="/admin">Admin</Link>}
      {user &&
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/library">Library</Link>
          <button onClick={logout}>Logout</button>
        </>
      }
    </nav>
  );
}
