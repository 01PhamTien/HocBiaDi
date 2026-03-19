// frontend/src/components/common/StatCard.jsx
import Card from "./Card";

export default function StatCard({
  title,
  value,
  subtitle,
  icon = null,
  color = "#d4af37",
  trend = null,
  highlight = false,
  className = "",
}) {
  return (
    <Card
      className={`stat-card ${highlight ? "stat-highlight" : ""} ${className}`.trim()}
    >
      {icon ? (
        <div className="stat-icon-wrapper">
          <div className="stat-icon" style={{ color }}>
            {icon}
          </div>
        </div>
      ) : null}

      <div className="stat-content">
        <p className="stat-title">{title}</p>

        <div className="stat-value-wrapper">
          <h3 className="stat-value gradient-gold">{value}</h3>

          {trend ? (
            <span
              className={`stat-trend ${trend === "up" ? "trend-up" : "trend-down"}`}
            >
              {trend === "up" ? "↑" : "↓"}
            </span>
          ) : null}
        </div>

        {subtitle ? <p className="stat-subtitle">{subtitle}</p> : null}
      </div>
    </Card>
  );
}