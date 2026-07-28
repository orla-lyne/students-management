import "./StatisticCard.css";

export default function StatisticCard({ title, value, icon: Icon }) {
  return (
    <div className="stat-card">
      <div>
        <p className="stat-title">{title}</p>
        <h3 className="stat-value">{value}</h3>
      </div>
      {Icon && <Icon className="stat-icon" size={20} />}
    </div>
  );
}
