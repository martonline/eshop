import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav>
      <Link to="/">Products</Link> | <Link to="/cart">Cart</Link> | <Link to="/orders">Orders</Link> | {user?.role === "admin" && <><Link to="/admin">Admin</Link> | </>}{" "}
      {user ? <button onClick={logout}>Log out</button> : <Link to="/login">Log in</Link>}
    </nav>
  );
}
