import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, User, LogOut, Home } from "lucide-react";
import { useUser } from "./UserContext";
import "./Sidebar.css";

export default function Sidebar() {
  const { logout } = useUser();

  return (
    <aside className="app-sidebar">
      <div className="sidebar-logo">SMS Panel</div>
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <Home size={18} /> <span>Home</span>
        </NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={18} /> <span>Dashboard</span>
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <Users size={18} /> <span>Students</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <User size={18} /> <span>Profile</span>
        </NavLink>
        <button onClick={logout} className="sidebar-logout-btn">
          <LogOut size={18} /> <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}
