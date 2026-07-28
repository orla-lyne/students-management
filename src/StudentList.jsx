import { useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import StudentRow from "./StudentRow";
import Button from "./Button";
import InputField from "./InputField";
import "./Students.css";

export default function StudentList() {
  const { studentData } = useUser();
  const navigate = useNavigate();

  const filtered = studentData || [];

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Student List</h2>
        <Button onClick={() => navigate("/students/add")}>Add Student</Button>
      </div>
      
      <div className="filters-row">
        <InputField 
          label="Search by Name" 
          value="" 
          onChange={() => {}} 
          placeholder="Enter a student name" 
          disabled={true} 
        />
        <div className="input-field-group">
          <label className="input-label">Filter by Gender</label>
          <select value="" onChange={() => {}} className="select-element" disabled>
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
