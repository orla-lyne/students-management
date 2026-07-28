import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { UserProvider, useUser } from "./UserContext";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Login from "./Login";
import Dashboard from "./Dashboard";
import StudentList from "./StudentList";       
import AddStudent from "./AddStudent";
import Profile from "./Profile";
import StudentDetails from "./StudentDetails";
import "./index.css";

function Layout() {
  const { user } = useUser();
  if (!user) return <Navigate to="/" replace />;
  
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="page-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/students/add" element={<AddStudent />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
