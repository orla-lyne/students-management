import { useUser } from "./UserContext";
import "./Navbar.css";

export default function Navbar() {
  const { user } = useUser();
  return (
    <header className="app-navbar">
      <h3>Student Management System</h3>
      <div className="navbar-user">Welcome, <strong>{user || "Teacher"}</strong></div>
    </header>
  );
}
