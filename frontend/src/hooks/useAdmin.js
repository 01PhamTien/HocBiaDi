import { useEffect, useMemo, useState } from "react";
import { Contract } from "ethers";
import useWallet from "./useWallet";
import { CONTRACTS, LOCAL_CHAIN_ID } from "../config/contracts";

export default function useAdmin() {
  const { signer, address, isConnected } = useWallet();
  const [adminAddress, setAdminAddress] = useState("");
  const [checkingAdmin, setCheckingAdmin] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadAdmin() {
      if (!signer || !isConnected) {
        setAdminAddress("");
        return;
      }

      try {
        setCheckingAdmin(true);

        // Có thể dùng 1 contract bất kỳ có owner(), ví dụ ProjectRegistry
        const registry = new Contract(
          CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.address,
          CONTRACTS[LOCAL_CHAIN_ID].ProjectRegistry.abi,
          signer
        );

        const owner = await registry.owner();

        if (!cancelled) {
          setAdminAddress(owner || "");
        }
      } catch (error) {
        console.error("Không đọc được owner:", error);
        if (!cancelled) {
          setAdminAddress("");
        }
      } finally {
        if (!cancelled) {
          setCheckingAdmin(false);
        }
      }
    }

    loadAdmin();

    return () => {
      cancelled = true;
    };
  }, [signer, isConnected]);

  const isAdmin = useMemo(() => {
    if (!address || !adminAddress) return false;
    return address.toLowerCase() === adminAddress.toLowerCase();
  }, [address, adminAddress]);

  return {
    isAdmin,
    adminAddress,
    checkingAdmin,
  };
}