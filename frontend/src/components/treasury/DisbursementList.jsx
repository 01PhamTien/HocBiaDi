import Card from "../common/Card";
import EmptyState from "../common/EmptyState";

function formatTime(timestamp) {
  if (!timestamp) return "-";
  return new Date(timestamp * 1000).toLocaleString("vi-VN");
}

function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function DisbursementList({ disbursements }) {
  if (disbursements.length === 0) {
    return (
      <Card title="Lịch sử giải ngân">
        <EmptyState
          title="Chưa có lần giải ngân nào"
          description="Khi quỹ được giải ngân, lịch sử sẽ hiển thị tại đây."
        />
      </Card>
    );
  }

  return (
    <Card title="Lịch sử giải ngân">
      <div className="disbursement-list">
        {[...disbursements].reverse().map((item) => (
          <div key={item.index} className="disbursement-item">
            <div className="disbursement-item__top">
              <strong>Dự án #{item.projectId}</strong>
              <span className="disbursement-item__time">
                {formatTime(item.timestamp)}
              </span>
            </div>

            <p>
              <strong>Người nhận:</strong> {shortenAddress(item.recipient)}
            </p>
            <p>
              <strong>Số tiền:</strong> {item.amount} ETH
            </p>
            <p>
              <strong>Ghi chú:</strong> {item.note || "-"}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}