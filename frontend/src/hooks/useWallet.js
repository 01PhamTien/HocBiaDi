import { useEffect, useState } from "react";
import { BrowserProvider } from "ethers";

export default function useWallet() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Bạn chưa cài MetaMask");
      return;
    }

    const browserProvider = new BrowserProvider(window.ethereum);
    await browserProvider.send("eth_requestAccounts", []);
    const currentSigner = await browserProvider.getSigner();
    const currentAddress = await currentSigner.getAddress();
    const network = await browserProvider.getNetwork();

    setProvider(browserProvider);
    setSigner(currentSigner);
    setAddress(currentAddress);
    setChainId(Number(network.chainId));
    setIsConnected(true);
  }

  async function checkConnection() {
    if (!window.ethereum) return;

    const accounts = await window.ethereum.request({
      method: "eth_accounts",
    });

    if (accounts.length > 0) {
      const browserProvider = new BrowserProvider(window.ethereum);
      const currentSigner = await browserProvider.getSigner();
      const currentAddress = await currentSigner.getAddress();
      const network = await browserProvider.getNetwork();

      setProvider(browserProvider);
      setSigner(currentSigner);
      setAddress(currentAddress);
      setChainId(Number(network.chainId));
      setIsConnected(true);
    }
  }

  useEffect(() => {
    checkConnection();

    if (!window.ethereum) return;

    const handleAccountsChanged = () => checkConnection();
    const handleChainChanged = () => window.location.reload();

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (!window.ethereum) return;
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, []);

  return {
    provider,
    signer,
    address,
    chainId,
    isConnected,
    connectWallet,
  };
}