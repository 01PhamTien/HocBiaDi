// frontend/src/components/wallet/ConnectWalletButton.jsx
import Button from "../common/Button";
import WalletInfo from "./WalletInfo";

export default function ConnectWalletButton({
  isConnected,
  address,
  chainId,
  connectWallet,
}) {
  if (isConnected) {
    return <WalletInfo address={address} chainId={chainId} />;
  }

  return (
    <div style={{ marginBottom: 20 }}>
      <Button onClick={connectWallet}>Kết nối MetaMask</Button>
    </div>
  );
}