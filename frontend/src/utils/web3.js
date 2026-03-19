import { BrowserProvider, Contract } from "ethers";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export async function getBrowserProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask chưa được cài");
  }

  return new BrowserProvider(window.ethereum);
}

export async function connectWallet() {
  const provider = await getBrowserProvider();
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  const address = await signer.getAddress();
  const network = await provider.getNetwork();

  return {
    provider,
    signer,
    address,
    chainId: Number(network.chainId),
  };
}

export async function getContracts() {
  const provider = await getBrowserProvider();
  const signer = await provider.getSigner();

  return {
    token: new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantToken.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantToken.abi,
      signer
    ),
    crowdsale: new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.abi,
      signer
    ),
    registry: new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.address,
      CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.abi,
      signer
    ),
    voting: new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.abi,
      signer
    ),
    treasury: new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.abi,
      signer
    ),
  };
}