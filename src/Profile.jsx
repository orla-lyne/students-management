import { useUser } from "./UserContext";
import "./Profile.css";

export default function Profile() {
  const { user } = useUser();

  return (
    <div className="profile-card">
      <div className="profile-pic">👨‍🏫</div>
      <h2>Teacher Profile</h2>
      <div className="profile-meta">
        <p><strong>Teacher Name:</strong> {user || "Teacher"}</p>
        <p><strong>Email:</strong> {user ? user.toLowerCase() : "teacher"}@school.com</p>
        <p><strong>Department:</strong> Science and Technology</p>
        <p><strong>School:</strong> High Tech Academy Campus</p>
      </div>
    </div>
  );
}
