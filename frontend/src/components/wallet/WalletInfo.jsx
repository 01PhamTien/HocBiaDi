import NetworkBadge from "./NetworkBadge";

function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function WalletInfo({ address, chainId }) {
  return (
    <div className="wallet-box">
      <p className="wallet-box__line">
        <strong>Wallet:</strong> {shortenAddress(address)}
      </p>
      <div>
        <NetworkBadge chainId={chainId} />
      </div>
    </div>
  );
}