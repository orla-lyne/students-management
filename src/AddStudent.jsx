import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import InputField from "./InputField";
import Button from "./Button";
import "./AddStudent.css";

export default function AddStudent() {
  const { addStudent, validateStudentForm } = useUser();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState({ 
    name: "", 
    age: "", 
    gender: "Male",
     course: "",
      email: "",
       phone: ""
       });

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validateStudentForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }
    addStudent(form);
    navigate("/students");
  };

  return (
    <div className="add-student-page">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}
        <InputField label="Student Name" 
        value={form.name} 
        onChange={e => setForm({...form, name: e.target.value})}
         placeholder="Enter full name" />
        <InputField label="Age"
         type="number" 
         value={form.age} 
         onChange={e => setForm({...form, age: e.target.value})}
          placeholder="Enter your age" />
        
        <div className="input-field-group">
          <label className="input-label">Gender</label>
          <select value={form.gender}
           onChange={e => setForm({...form, gender: e.target.value})}
            className="select-element">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        
        <InputField label="Course"
         value={form.course}
          onChange={e => setForm({...form, course: e.target.value})}
           placeholder="Enter course department" />
        <InputField label="Email Address"
         type="email" value={form.email}
          onChange={e => setForm({...form, email: e.target.value})}
           placeholder="student email" />
        <InputField label="Phone Number"
         value={form.phone} 
         onChange={e => setForm({...form, phone: e.target.value})} 
         placeholder="+237" />
        
        <div className="form-buttons">
          <Button type="submit">Add Student</Button>
          <Button variant="secondary" onClick={() => navigate("/students")}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
