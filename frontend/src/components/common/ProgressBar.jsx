// frontend/src/components/common/ProgressBar.jsx
export default function ProgressBar({
  value = 0,
  max = 100,
  label = "",
  color = "var(--accent-teal)",
  showPercentage = true,
  animated = true,
  className = "",
  style = {},
  ...props
}) {
  const safeMax = Number(max) > 0 ? Number(max) : 1;
  const safeValue = Number(value) >= 0 ? Number(value) : 0;
  const percent = Math.min((safeValue / safeMax) * 100, 100);

  function getFillStyle() {
    if (percent >= 90) {
      return {
        background:
          "linear-gradient(90deg, var(--accent-gold), var(--accent-gold-light), var(--accent-gold))",
        boxShadow: "0 0 18px rgba(212, 175, 55, 0.55)",
      };
    }

    if (percent >= 50) {
      return {
        background:
          "linear-gradient(90deg, var(--accent-teal), var(--accent-cyan), var(--accent-teal))",
        boxShadow: "0 0 12px rgba(45, 212, 191, 0.4)",
      };
    }

    return {
      background: color,
      boxShadow: "0 0 8px rgba(45, 212, 191, 0.3)",
    };
  }

  return (
    <div
      className={`ui-progress-container glass-progress gold-accent-border ${className}`.trim()}
      style={style}
      {...props}
    >
      {label ? (
        <div className="ui-progress__label serif-title">{label}</div>
      ) : null}

      <div className="ui-progress__bar">
        <div
          className={`ui-progress__fill ${animated ? "animate-fill" : ""}`}
          style={{
            width: `${percent}%`,
            ...getFillStyle(),
            transition: animated
              ? "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)"
              : "none",
          }}
        />
      </div>

      <div className="ui-progress__meta-row">
        <p className="ui-progress__meta">
          {safeValue.toLocaleString()} / {safeMax.toLocaleString()}
        </p>

        {showPercentage ? (
          <p className="ui-progress__percent gradient-gold">
            {percent.toFixed(1)}%
          </p>
        ) : null}
      </div>
    </div>
  );
}