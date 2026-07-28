import { useParams, useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import Button from "./Button";
import "./StudentDetails.css";

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { studentData } = useUser();
  const student = studentData.find(st => st.id === Number(id));

  if (!student) return <div className="details-card"><p>Student details not found.</p></div>;

  return (
    <div className="details-card">
      <h2>Student Details</h2>
      <div className="info-grid">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Gender:</strong> {student.gender}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Phone:</strong> {student.phone}</p>
      </div>
      <div className="details-actions">
        <Button variant="secondary" onClick={() => navigate("/students")}>Back</Button>
      </div>
    </div>
  );
}
