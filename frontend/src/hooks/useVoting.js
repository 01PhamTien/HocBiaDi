import { useEffect, useState } from "react";
import { Contract, formatEther, parseEther } from "ethers";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export default function useVoting(signer, address, roundId) {
  const [token, setToken] = useState(null);
  const [voting, setVoting] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [round, setRound] = useState(null);
  const [eligibleProjectIds, setEligibleProjectIds] = useState([]);
  const [projectVotes, setProjectVotes] = useState({});
  const [winningProjects, setWinningProjects] = useState([]);

  const [tokenBalance, setTokenBalance] = useState("0");
  const [votingPower, setVotingPower] = useState("0");
  const [remainingVotingPower, setRemainingVotingPower] = useState("0");

  useEffect(() => {
    if (!signer) return;

    const tokenContract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantToken.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantToken.abi,
      signer
    );

    const votingContract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantVoting.abi,
      signer
    );

    setToken(tokenContract);
    setVoting(votingContract);
  }, [signer]);

  async function loadVotingData() {
    if (!token || !voting || !address || !roundId) return;

    setLoading(true);
    setError("");

    try {
      const roundData = await voting.votingRounds(roundId);

      if (!roundData.exists) {
        throw new Error(`Không tìm thấy voting round #${roundId}`);
      }

      const [
        eligibleIds,
        winningIds,
        balance,
        power,
        remaining,
      ] = await Promise.all([
        voting.getEligibleProjects(roundId),
        voting.getWinningProjects(roundId),
        token.balanceOf(address),
        voting.getVotingPower(roundId, address),
        voting.getRemainingVotingPower(roundId, address),
      ]);

      const votesEntries = await Promise.all(
        eligibleIds.map(async (id) => {
          const v = await voting.getProjectVotes(roundId, id);
          return [Number(id), formatEther(v)];
        })
      );

      setRound({
        id: Number(roundData.id),
        startTime: Number(roundData.startTime),
        endTime: Number(roundData.endTime),
        snapshotBlock: Number(roundData.snapshotBlock),
        finalized: roundData.finalized,
        exists: roundData.exists,
      });

      setEligibleProjectIds(eligibleIds.map((x) => Number(x)));
      setWinningProjects(winningIds.map((x) => Number(x)));
      setProjectVotes(Object.fromEntries(votesEntries));

      setTokenBalance(formatEther(balance));
      setVotingPower(formatEther(power));
      setRemainingVotingPower(formatEther(remaining));
    } catch (err) {
      console.error("Load voting error:", err);
      setError(err?.reason || err?.message || "Load voting thất bại");
    } finally {
      setLoading(false);
    }
  }

  async function delegateToSelf() {
    if (!token || !address) throw new Error("Chưa kết nối ví/token");

    const tx = await token.delegate(address);
    await tx.wait();
    await loadVotingData();
  }

  async function submitVoteBatch(voteMap) {
    if (!voting) throw new Error("Chưa kết nối voting contract");

    const selectedIds = [];
    const selectedAmounts = [];

    Object.entries(voteMap).forEach(([projectId, amount]) => {
      if (amount && Number(amount) > 0) {
        selectedIds.push(Number(projectId));
        selectedAmounts.push(parseEther(amount));
      }
    });

    if (selectedIds.length === 0) {
      throw new Error("Bạn chưa nhập số phiếu nào");
    }

    const tx = await voting.voteBatch(roundId, selectedIds, selectedAmounts);
    await tx.wait();
    await loadVotingData();
  }

  useEffect(() => {
    loadVotingData();
  }, [token, voting, address, roundId]);

  return {
    loading,
    error,
    round,
    eligibleProjectIds,
    projectVotes,
    winningProjects,
    tokenBalance,
    votingPower,
    remainingVotingPower,
    loadVotingData,
    delegateToSelf,
    submitVoteBatch,
  };
}