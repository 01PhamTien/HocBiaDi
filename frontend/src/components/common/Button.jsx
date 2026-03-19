// frontend/src/components/common/Button.jsx
export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  style = {},
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`ui-button ui-button--${variant} premium-button ${className}`.trim()}
      style={style}
      {...props}
    >
      <span className="button-content">{children}</span>
      <span className="button-shine" />
    </button>
  );
}