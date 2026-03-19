import addresses from "../contracts/addresses.json";

import GrantTokenArtifact from "../contracts/abi/GrantToken.json";
import GrantCrowdsaleArtifact from "../contracts/abi/GrantCrowdsale.json";
import ProjectRegistryArtifact from "../contracts/abi/ProjectRegistry.json";
import GrantVotingArtifact from "../contracts/abi/GrantVoting.json";
import GrantTreasuryArtifact from "../contracts/abi/GrantTreasury.json";

export const LOCAL_CHAIN_ID = 31337;

export const CONTRACTS = {
  [LOCAL_CHAIN_ID]: {
    GrantToken: {
      address: addresses["31337"].GrantToken,
      abi: GrantTokenArtifact.abi,
    },
    GrantCrowdsale: {
      address: addresses["31337"].GrantCrowdsale,
      abi: GrantCrowdsaleArtifact.abi,
    },
    ProjectRegistry: {
      address: addresses["31337"].ProjectRegistry,
      abi: ProjectRegistryArtifact.abi,
    },
    GrantVoting: {
      address: addresses["31337"].GrantVoting,
      abi: GrantVotingArtifact.abi,
    },
    GrantTreasury: {
      address: addresses["31337"].GrantTreasury,
      abi: GrantTreasuryArtifact.abi,
    },
  },
};