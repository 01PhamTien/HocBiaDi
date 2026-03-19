// frontend/src/components/common/EmptyState.jsx
export default function EmptyState({
  title = "Chưa có dữ liệu",
  description = "",
  illustration = "blockchain-empty",
  hint = "Hãy thử tải lại dữ liệu hoặc thêm thông tin mới nhé!",
  action = null,
  className = "",
  style = {},
}) {
  return (
    <div
      className={`ui-empty glass-empty gold-accent-border ${className}`.trim()}
      style={style}
    >
      <div className="empty-illustration">
        <img
          src={`/illustrations/${illustration}.svg`}
          alt={title}
          className="empty-img"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <h3 className="ui-empty__title serif-title gradient-gold">
        {title}
      </h3>

      {description ? (
        <p className="ui-empty__description">{description}</p>
      ) : null}

      {hint ? <p className="empty-hint">{hint}</p> : null}

      {action ? <div className="empty-action">{action}</div> : null}
    </div>
  );
}