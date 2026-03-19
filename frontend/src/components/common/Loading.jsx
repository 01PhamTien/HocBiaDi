// frontend/src/components/common/Loading.jsx
export default function Loading({
  text = "Đang tải dữ liệu...",
  hint = "Hệ thống đang kiểm tra blockchain • Vui lòng chờ một chút...",
  size = "medium", // small | medium | large
  fullScreen = false,
  className = "",
  style = {},
  ...props
}) {
  return (
    <div
      className={`ui-loading ${fullScreen ? "full-screen" : ""} glass-loading gold-accent-border ${className}`.trim()}
      style={style}
      {...props}
    >
      <div className="loading-spinner-container">
        <div className={`loading-spinner spinner-${size}`}>
          <div className="spinner-ring"></div>
          <div className="spinner-core gradient-gold"></div>
        </div>

        <div className="loading-icon-overlay">
          <svg
            className="loading-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      <h3 className="loading-text serif-title gradient-gold">{text}</h3>

      {hint ? <p className="loading-hint">{hint}</p> : null}
    </div>
  );
}