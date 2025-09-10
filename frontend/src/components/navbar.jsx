import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <Link to="/">Stores</Link> |{" "}
      {!user && <Link to="/login">Login</Link>} |{" "}
      {!user && <Link to="/register">Register</Link>} |{" "}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>} |{" "}
      {user?.role === "owner" && <Link to="/owner">Owner</Link>} |{" "}
      {user && <button onClick={logout}>Logout</button>}
    </nav>
  );
}
