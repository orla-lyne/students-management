import { useNavigate } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";
import { useUser } from "./UserContext";
import Button from "./Button";
import "./StudentRow.css";

export default function StudentRow({ student }) {
  const navigate = useNavigate();
  const { deleteStudent } = useUser();

  return (
    <tr className="student-tr">
      <td>{student.name}</td>
      <td>{student.age}</td>
      <td>{student.gender}</td>
      <td>{student.course}</td>
      <td className="action-cells">
        <Button variant="small-view" onClick={() => navigate(`/students/${student.id}`)}>
          <Eye size={14} /> View
        </Button>
        <Button variant="small-delete" onClick={() => deleteStudent(student.id)}>
          <Trash2 size={14} /> Delete
        </Button>
      </td>
    </tr>
  );
}
