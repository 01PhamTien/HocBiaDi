// frontend/src/components/wallet/NetworkBadge.jsx
export default function NetworkBadge({ chainId }) {
  let label = "Unknown Network";
  let status = "default";

  if (chainId === 31337) {
    label = "Hardhat Localhost";
    status = "success";
  } else if (chainId === 1) {
    label = "Ethereum Mainnet";
    status = "info";
  } else if (chainId === 11155111) {
    label = "Sepolia";
    status = "warning";
  }

  const styles = {
    success: {
      background: "#DCFCE7",
      color: "#166534",
    },
    info: {
      background: "#DBEAFE",
      color: "#1D4ED8",
    },
    warning: {
      background: "#FEF3C7",
      color: "#92400E",
    },
    default: {
      background: "#E5E7EB",
      color: "#374151",
    },
  };

  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        ...styles[status],
      }}
    >
      {label} {chainId ? `(${chainId})` : ""}
    </span>
  );
}