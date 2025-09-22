import { network } from "hardhat";

async function main() {
  console.log("🚀 Deploying contracts to localhost...");
  
  const { viem } = await network.connect();
  
  // Deploy ProduceTrace
  console.log("📦 Deploying ProduceTrace...");
  const produceTrace = await viem.deployContract("ProduceTrace");
  console.log("✅ ProduceTrace deployed to:", produceTrace.address);
  
  // Deploy Counter
  console.log("🔢 Deploying Counter...");
  const counter = await viem.deployContract("Counter");
  console.log("✅ Counter deployed to:", counter.address);
  
  console.log("\n🎉 Deployment Complete!");
  console.log("=====================================");
  console.log("ProduceTrace Contract:", produceTrace.address);
  console.log("Counter Contract:", counter.address);
  console.log("=====================================");
  console.log("\n📝 Copy these addresses to your frontend!");
  console.log("🌐 Frontend: http://localhost:3000");
  console.log("🔗 Hardhat Node: http://localhost:8545");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
