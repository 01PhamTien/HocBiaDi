import { formatEther } from "ethers";

export function formatEth(value) {
  try {
    return Number(formatEther(value)).toLocaleString();
  } catch {
    return "0";
  }
}

export function shortenAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}