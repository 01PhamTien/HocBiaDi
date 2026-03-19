import Card from "../common/Card";
import StatusBadge from "../common/StatusBadge";
import { VI } from "../../i18n/vi";

function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function ProjectCard({ project }) {
  return (
    <Card style={{ height: "100%" }}>
      <div className="project-card__top">
        <div>
          <h3 style={{ margin: 0 }}>
            #{project.id} - {project.name}
          </h3>
          <p className="project-card__recipient">
            {VI.dashboard.recipient}: {shortenAddress(project.recipient)}
          </p>
        </div>

        <div className="row-wrap">
          <StatusBadge
            label={
              project.approved
                ? VI.dashboard.approvedStatus
                : VI.projects.notApprovedStatus
            }
            status={project.approved ? "success" : "warning"}
          />
          <StatusBadge
            label={
              project.active
                ? VI.dashboard.activeStatus
                : VI.dashboard.inactiveStatus
            }
            status={project.active ? "info" : "default"}
          />
        </div>
      </div>

      <p className="project-card__desc">
        {project.description || "Không có mô tả"}
      </p>

      <div className="project-card__stats">
        <div className="project-card__stat">
          <p className="project-card__stat-label">{VI.dashboard.requested}</p>
          <h4 className="project-card__stat-value">
            {project.requestedAmount} ETH
          </h4>
        </div>

        <div className="project-card__stat">
          <p className="project-card__stat-label">{VI.dashboard.allocated}</p>
          <h4 className="project-card__stat-value">
            {project.allocatedAmount} ETH
          </h4>
        </div>
      </div>
    </Card>
  );
}