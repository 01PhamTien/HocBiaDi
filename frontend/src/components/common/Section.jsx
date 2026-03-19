// frontend/src/components/common/Section.jsx
import Card from "./Card";

export default function Section({
  title,
  description,
  children,
  className = "",
  style = {},
  icon = null,
  highlight = false,
}) {
  return (
    <div
      className={`ui-section ${highlight ? "section-highlight" : ""} ${className}`.trim()}
    >
      <Card className="section-card" style={style}>
        <div className="section-header">
          {icon ? <div className="section-icon">{icon}</div> : null}

          <div className="section-title-wrapper">
            {title ? (
              <h2 className="ui-section__title serif-title gradient-gold">
                {title}
              </h2>
            ) : null}

            {description ? (
              <p className="ui-section__description">{description}</p>
            ) : null}
          </div>
        </div>

        <div className="section-content">{children}</div>
      </Card>
    </div>
  );
}