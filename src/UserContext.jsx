import { createContext, useContext, useState, useEffect } from "react";
import initialStudentData from "./StudentData.js";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => localStorage.getItem("teacherName") || null);
  const [studentData, setStudentData] = useState(() => {
    const saved = localStorage.getItem("studentData");
    return saved ? JSON.parse(saved) : initialStudentData;
  });

  useEffect(() => {
    localStorage.setItem("studentData", JSON.stringify(studentData));
  }, [studentData]);

  const login = (email, password) => {
    if (!email || !password) return "Email and password are required!";
    const extractedName = email.split("@")[0];
    const teacherName = extractedName.charAt(0).toUpperCase() + extractedName.slice(1);
    setUser(teacherName);
    localStorage.setItem("teacherName", teacherName);
    return null;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("teacherName");
  };

  const validateStudentForm = (form) => {
    if (!form.name || !form.age || !form.gender || !form.course || !form.email || !form.phone) {
      return "All fields must be filled!";
    }
    if (isNaN(form.age) || Number(form.age) <= 0) {
      return "Please enter a valid age!";
    }
    return null;
  };

  const addStudent = (newInputData) => {
    const newStudent = {
      ...newInputData,
      id: Date.now(),
      age: Number(newInputData.age),
      level: "Level 1"
    };
    setStudentData((prev) => [newStudent, ...prev]);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudentData((prev) => prev.filter((st) => st.id !== id));
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, studentData, addStudent, deleteStudent, validateStudentForm }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
