import { useEffect, useState } from "react";
import { Contract, formatEther } from "ethers";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export default function useTreasury(signer, projectIds = []) {
  const [treasury, setTreasury] = useState(null);
  const [loading, setLoading] = useState(false);

  const [balance, setBalance] = useState("0");
  const [availableToAllocate, setAvailableToAllocate] = useState("0");
  const [projectFunds, setProjectFunds] = useState({});
  const [disbursements, setDisbursements] = useState([]);

  useEffect(() => {
    if (!signer) return;

    const treasuryContract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.abi,
      signer
    );

    setTreasury(treasuryContract);
  }, [signer]);

  async function loadTreasuryData() {
    if (!treasury) return;

    setLoading(true);
    try {
      const [treasuryBalance, available, disbursementCount] = await Promise.all([
        treasury.getTreasuryBalance(),
        treasury.getAvailableToAllocate(),
        treasury.getDisbursementCount(),
      ]);

      setBalance(formatEther(treasuryBalance));
      setAvailableToAllocate(formatEther(available));

      const fundEntries = await Promise.all(
        projectIds.map(async (projectId) => {
          const [allocated, released] = await Promise.all([
            treasury.allocatedAmount(projectId),
            treasury.releasedAmount(projectId),
          ]);

          return [
            Number(projectId),
            {
              allocatedAmount: formatEther(allocated),
              releasedAmount: formatEther(released),
            },
          ];
        })
      );

      setProjectFunds(Object.fromEntries(fundEntries));

      const count = Number(disbursementCount);
      const disbursementList = [];

      for (let i = 0; i < count; i++) {
        const d = await treasury.getDisbursement(i);

        disbursementList.push({
          index: i,
          projectId: Number(d.projectId),
          recipient: d.recipient,
          amount: formatEther(d.amount),
          timestamp: Number(d.timestamp),
          note: d.note,
        });
      }

      setDisbursements(disbursementList);
    } catch (error) {
      console.error("Load treasury error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTreasuryData();
  }, [treasury, JSON.stringify(projectIds)]);

  return {
    loading,
    balance,
    availableToAllocate,
    projectFunds,
    disbursements,
    loadTreasuryData,
  };
}