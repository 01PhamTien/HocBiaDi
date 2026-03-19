// frontend/src/components/common/StatusBadge.jsx
export default function StatusBadge({
  label,
  status = "default",
  size = "medium",
  withIcon = true,
  className = "",
  style = {},
  ...props
}) {
  const icons = {
    success: (
      <svg className="badge-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm3.5 4.5l-5 5-2-2L3 9l4 4 6-6-1.5-1.5z" />
      </svg>
    ),
    warning: (
      <svg className="badge-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 12a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 001-1V5a1 1 0 00-2 0v3a1 1 0 001 1z" />
      </svg>
    ),
    danger: (
      <svg className="badge-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 2a6 6 0 100 12A6 6 0 008 2zm0 9a1 1 0 110-2 1 1 0 010 2zm0-4a1 1 0 011-1V5a1 1 0 00-2 0v2a1 1 0 011 1z" />
      </svg>
    ),
    error: (
      <svg className="badge-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 2a6 6 0 100 12A6 6 0 008 2zm0 9a1 1 0 110-2 1 1 0 010 2zm0-4a1 1 0 011-1V5a1 1 0 00-2 0v2a1 1 0 011 1z" />
      </svg>
    ),
    info: (
      <svg className="badge-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zM8 3a1 1 0 100 2 1 1 0 000-2zm0 3a1 1 0 011 1v5a1 1 0 11-2 0V7a1 1 0 011-1z" />
      </svg>
    ),
    default: null,
  };

  const showIcon = withIcon && !!icons[status];

  return (
    <span
      className={`ui-badge ui-badge--${status} badge-size-${size} ${
        showIcon ? "badge-with-icon" : ""
      } glass-badge gold-accent-border ${className}`.trim()}
      style={style}
      {...props}
    >
      {showIcon ? (
        <span className="badge-icon-wrapper">{icons[status]}</span>
      ) : null}

      <span className="badge-label">{label}</span>
    </span>
  );
}