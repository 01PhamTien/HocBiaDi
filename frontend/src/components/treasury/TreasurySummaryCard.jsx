import Card from "../common/Card";

export default function TreasurySummaryCard({ balance, availableToAllocate }) {
  return (
    <Card title="Tổng quan ngân quỹ">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        <div
          style={{
            background: "#F9FAFB",
            borderRadius: 10,
            padding: 14,
          }}
        >
          <p style={{ margin: 0, color: "#6B7280" }}>Số dư ngân quỹ</p>
          <h3 style={{ margin: "8px 0 0 0" }}>{balance} ETH</h3>
        </div>

        <div
          style={{
            background: "#F9FAFB",
            borderRadius: 10,
            padding: 14,
          }}
        >
          <p style={{ margin: 0, color: "#6B7280" }}>Số tiền có thể phân bổ</p>
          <h3 style={{ margin: "8px 0 0 0" }}>{availableToAllocate} ETH</h3>
        </div>
      </div>
    </Card>
  );
}