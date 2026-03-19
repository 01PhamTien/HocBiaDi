import hre from "hardhat";
import fs from "node:fs";
import path from "node:path";

const { ethers } = hre;

async function main() {
  const deployFile = path.resolve("deployments", "localhost.json");

  if (!fs.existsSync(deployFile)) {
    throw new Error(`Deployment file not found: ${deployFile}`);
  }

  const [deployer] = await ethers.getSigners();
  const data = JSON.parse(fs.readFileSync(deployFile, "utf8"));

  const registry = await ethers.getContractAt(
    "ProjectRegistry",
    data.contracts.ProjectRegistry
  );

  const projects = [
    {
      name: "STEM Scholarships",
      description: "Scholarship support for underprivileged students.",
      metadataURI: "ipfs://stem-scholarships-demo",
      recipient: deployer.address,
      requestedAmount: ethers.parseEther("5"),
    },
    {
      name: "Community Coding Class",
      description: "Free weekend coding classes for local students.",
      metadataURI: "ipfs://coding-class-demo",
      recipient: deployer.address,
      requestedAmount: ethers.parseEther("3"),
    },
    {
      name: "Clean Water Sensors",
      description: "Prototype low-cost water quality sensors.",
      metadataURI: "ipfs://water-sensors-demo",
      recipient: deployer.address,
      requestedAmount: ethers.parseEther("7"),
    },
  ];

  for (const p of projects) {
    const tx = await registry.addProject(
      p.name,
      p.description,
      p.metadataURI,
      p.recipient,
      p.requestedAmount
    );

    const receipt = await tx.wait();

    const event = receipt.logs.find(
      (log) => log.fragment && log.fragment.name === "ProjectAdded"
    );

    const projectId = event ? event.args.projectId.toString() : "?";

    console.log(`Added project ${projectId}: ${p.name}`);

    await (await registry.setProjectApproval(projectId, true)).wait();
    console.log(`Approved project ${projectId}`);
  }

  console.log("\nDemo seed completed on localhost.");
  console.log("Projects were added and approved.");
  console.log("Create a voting round later, after a user buys token and delegates.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});