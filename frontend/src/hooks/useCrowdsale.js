import { useEffect, useState } from "react";
import { Contract, formatEther, parseEther } from "ethers";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export default function useCrowdsale(signer) {
  const [crowdsale, setCrowdsale] = useState(null);
  const [data, setData] = useState({
    rate: "0",
    softCap: "0",
    hardCap: "0",
    weiRaised: "0",
    tokensSold: "0",
    startTime: 0,
    endTime: 0,
    finalized: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!signer) return;

    const contract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantCrowdsale.abi,
      signer
    );

    setCrowdsale(contract);
  }, [signer]);

  async function loadCrowdsaleData() {
    if (!crowdsale) return;

    setLoading(true);
    try {
      const [
        rate,
        softCap,
        hardCap,
        weiRaised,
        tokensSold,
        startTime,
        endTime,
        finalized,
      ] = await Promise.all([
        crowdsale.rate(),
        crowdsale.softCap(),
        crowdsale.hardCap(),
        crowdsale.weiRaised(),
        crowdsale.tokensSold(),
        crowdsale.startTime(),
        crowdsale.endTime(),
        crowdsale.finalized(),
      ]);

      setData({
        rate: rate.toString(),
        softCap: formatEther(softCap),
        hardCap: formatEther(hardCap),
        weiRaised: formatEther(weiRaised),
        tokensSold: formatEther(tokensSold),
        startTime: Number(startTime),
        endTime: Number(endTime),
        finalized,
      });
    } catch (error) {
      console.error("Load crowdsale error:", error);
    } finally {
      setLoading(false);
    }
  }

  async function buyTokens(ethAmount) {
    if (!crowdsale) throw new Error("Chưa kết nối contract");
    if (!ethAmount || Number(ethAmount) <= 0) {
      throw new Error("Số ETH không hợp lệ");
    }

    const tx = await crowdsale.buyTokens({
      value: parseEther(ethAmount),
    });

    await tx.wait();
    await loadCrowdsaleData();
    return tx;
  }

  useEffect(() => {
    loadCrowdsaleData();
  }, [crowdsale]);

  return {
    crowdsale,
    data,
    loading,
    loadCrowdsaleData,
    buyTokens,
  };
}