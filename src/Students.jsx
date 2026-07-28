import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import StudentRow from "./StudentRow";
import Button from "./Button";
import InputField from "./InputField";
import "./Students.css";
import "./Stusents.js"

export default function Students() {
  const { students } = useUser();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");

  const filtered = students ? students.filter(st => {
    const matchesSearch = st.name.toLowerCase().includes(search.toLowerCase());
    const matchesGender = genderFilter === "" || st.gender === genderFilter;
    return matchesSearch && matchesGender;
  }) : [];

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Student List</h2>
        <Button onClick={() => navigate("/students/add")}>Add Student</Button>
      </div>
      
      <div className="filters-row">
        <InputField 
          label="Search by Name" 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          placeholder="Type a student name..." 
        />
        <div className="input-field-group">
          <label className="input-label">Filter by Gender</label>
          <select value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)} className="select-element">
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="no-data">No students found.</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(st => (
              <StudentRow key={st.id} student={st} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
