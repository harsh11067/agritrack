import { network } from "hardhat";

async function main() {
  const { viem } = await network.connect();
  
  console.log("Deploying ProduceTrace contract...");
  const produceTrace = await viem.deployContract("ProduceTrace");
  console.log("ProduceTrace deployed to:", produceTrace.address);
  
  console.log("\nDeploying Counter contract...");
  const counter = await viem.deployContract("Counter");
  console.log("Counter deployed to:", counter.address);
  
  console.log("\n=== Deployment Summary ===");
  console.log("ProduceTrace:", produceTrace.address);
  console.log("Counter:", counter.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
