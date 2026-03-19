import Card from "../common/Card";
import StatusBadge from "../common/StatusBadge";
import ProgressBar from "../common/ProgressBar";

function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function getFundStatus(requested, allocated, released) {
  const alloc = Number(allocated || 0);
  const rel = Number(released || 0);

  if (alloc === 0 && rel === 0) return { label: "Chưa phân bổ", status: "default" };
  if (alloc > 0 && rel === 0) return { label: "Đã phân bổ", status: "info" };
  if (rel > 0 && rel < alloc) return { label: "Đã giải ngân một phần", status: "warning" };
  if (alloc > 0 && rel >= alloc) return { label: "Đã giải ngân", status: "success" };

  return { label: "Không xác định", status: "default" };
}

export default function ProjectFundCard({ project, fund }) {
  const allocated = Number(fund?.allocatedAmount || 0);
  const released = Number(fund?.releasedAmount || 0);
  const requested = Number(project.requestedAmount || 0);

  const status = getFundStatus(requested, allocated, released);

  return (
    <Card style={{ height: "100%" }}>
      <div className="fund-card__top">
        <div>
          <h3 style={{ margin: 0 }}>
            #{project.id} - {project.name}
          </h3>
          <p className="fund-card__recipient">
            Người nhận: {shortenAddress(project.recipient)}
          </p>
        </div>

        <StatusBadge label={status.label} status={status.status} />
      </div>

      <div className="fund-card__stats">
        <div className="fund-card__stat">
          <p className="fund-card__stat-label">Số vốn yêu cầu</p>
          <h4 className="fund-card__stat-value">{project.requestedAmount} ETH</h4>
        </div>

        <div className="fund-card__stat">
          <p className="fund-card__stat-label">Đã phân bổ</p>
          <h4 className="fund-card__stat-value">{fund?.allocatedAmount || "0"} ETH</h4>
        </div>

        <div className="fund-card__stat">
          <p className="fund-card__stat-label">Đã giải ngân</p>
          <h4 className="fund-card__stat-value">{fund?.releasedAmount || "0"} ETH</h4>
        </div>
      </div>

      <ProgressBar
        value={allocated}
        max={requested || 1}
        label="Đã phân bổ / Yêu cầu"
        color="#2563EB"
      />

      <div style={{ marginTop: 14 }}>
        <ProgressBar
          value={released}
          max={allocated || 1}
          label="Đã giải ngân / Đã phân bổ"
          color="#16A34A"
        />
      </div>
    </Card>
  );
}