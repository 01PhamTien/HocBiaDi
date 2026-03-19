// frontend/src/components/common/Card.jsx
export default function Card({
  children,
  title,
  className = "",
  style = {},
  ...props
}) {
  return (
    <div
      className={`ui-card glass-card gold-accent-border ${className}`.trim()}
      style={style}
      {...props}
    >
      {title ? (
        <h3 className="ui-card__title serif-title gradient-gold">
          {title}
        </h3>
      ) : null}

      <div className="card-content">{children}</div>
    </div>
  );
}