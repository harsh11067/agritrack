import assert from "node:assert/strict";
import { describe, it, beforeEach } from "node:test";

import { network } from "hardhat";

describe("ProduceTrace", async function () {
  const { viem } = await network.connect();
  const publicClient = await viem.getPublicClient();
  const [owner, addr1, addr2] = await viem.getWalletClients();

  let contract;

  beforeEach(async function () {
    contract = await viem.deployContract("ProduceTrace");
  });

  it("should create a batch", async function () {
    await contract.write.createBatch(["BATCH-001", "ipfs://QmHash"]);
    const batch = await contract.read.batches(["BATCH-001"]);
    assert.equal(batch[4], true); // exists is at index 4
    assert.equal(batch[1].toLowerCase(), owner.account.address.toLowerCase()); // owner is at index 1
  });

  it("should transfer ownership", async function () {
    await contract.write.createBatch(["BATCH-002", "ipfs://QmHash"]);
    await contract.write.transferOwnership(["BATCH-002", addr1.account.address]);
    const batch = await contract.read.batches(["BATCH-002"]);
    assert.equal(batch[1].toLowerCase(), addr1.account.address.toLowerCase()); // owner is at index 1
  });

  it("should log events", async function () {
    await contract.write.createBatch(["BATCH-003", "ipfs://QmHash"]);
    await contract.write.logEvent(["BATCH-003", 1, "ipfs://EventHash"]); // Role 1 = PACKER
    const events = await contract.read.getEvents(["BATCH-003"]);
    assert.equal(events.length, 1);
    assert.equal(events[0].eventHash, "ipfs://EventHash");
  });
});
