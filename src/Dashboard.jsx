import { useUser } from "./UserContext";
import StatisticCard from "./StatisticCard";
import { Users, Venus, Mars, Calendar } from "lucide-react";
import "./Dashboard.css";

export default function Dashboard() {
  const { studentData, user } = useUser();
  const total = studentData ? studentData.length : 0;
  const males = studentData ? studentData.filter(s => s.gender === "Male").length : 0;
  const females = studentData ? studentData.filter(s => s.gender === "Female").length : 0;

  return (
    <div className="dashboard-page">
      <h2>Welcome {user || "Teacher"}</h2>
      <p className="date-display"><Calendar size={16} /> Today's Date: {new Date().toLocaleDateString()}</p>
      
      <div className="stats-heading">Quick Statistics</div>
      <div className="stats-grid">
        <StatisticCard title="Students" value={total} icon={Users} />
        <StatisticCard title="Male" value={males} icon={Mars} />
        <StatisticCard title="Female" value={females} icon={Venus} />
      </div>
      
      <div className="recent-section">
        <h3>Recent Students</h3>
        <ul className="recent-list">
          {studentData && studentData.slice(0, 3).map((st) => (
            <li key={st.id} className="recent-item">
              <span className="student-name">{st.name}</span>
              <span className="student-course">{st.course}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
