import { useEffect, useState } from "react";
import { Contract, formatEther } from "ethers";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export default function useProjects(signer) {
  const [registry, setRegistry] = useState(null);
  const [treasury, setTreasury] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!signer) return;

    const registryContract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.address,
      CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.abi,
      signer
    );

    const treasuryContract = new Contract(
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.address,
      CONTRACTS[LOCAL_CHAIN_ID].GrantTreasury.abi,
      signer
    );

    setRegistry(registryContract);
    setTreasury(treasuryContract);
  }, [signer]);

  async function loadProjects() {
    if (!registry || !treasury) return;

    setLoading(true);
    try {
      const ids = await registry.getAllProjectIds();

      const projectList = await Promise.all(
        ids.map(async (id) => {
          const projectId = Number(id);

          const [p, allocatedAmount] = await Promise.all([
            registry.getProject(id),
            treasury.allocatedAmount(id),
          ]);

          return {
            id: Number(p.id),
            name: p.name,
            description: p.description,
            metadataURI: p.metadataURI,
            recipient: p.recipient,
            requestedAmount: formatEther(p.requestedAmount),
            allocatedAmount: formatEther(allocatedAmount),
            active: p.active,
            approved: p.approved,
            exists: p.exists,
          };
        })
      );

      setProjects(projectList);
    } catch (error) {
      console.error("Load projects error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, [registry, treasury]);

  return {
    projects,
    loading,
    loadProjects,
  };
}