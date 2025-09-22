// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ProduceTrace {
    enum Role { FARMER, PACKER, TRANSPORTER, WHOLESALER, RETAILER, CONSUMER }

    struct Batch {
        string id;
        address owner;
        string ipfsHash; // off-chain data
        uint256 quantity;
        uint256 price; // price in wei
        uint256 createdAt;
        bool exists;
    }

    struct Event {
        string batchId;
        address actor;
        Role role;
        string eventHash; // hash of metadata stored off-chain
        uint256 quantity;
        uint256 price; // price at this step
        uint256 timestamp;
    }

    mapping(string => Batch) public batches;
    mapping(string => Event[]) public events;

    event BatchCreated(string indexed id, address indexed owner, string ipfsHash, uint256 quantity, uint256 price, uint256 ts);
    event OwnershipTransferred(string indexed id, address indexed from, address indexed to, uint256 ts);
    event EventLogged(string indexed id, address indexed actor, Role role, string eventHash, uint256 quantity, uint256 price, uint256 ts);

    function createBatch(string calldata _id, string calldata _ipfsHash, uint256 _quantity, uint256 _price) external {
        require(!batches[_id].exists, "Batch already exists");
        batches[_id] = Batch({
            id: _id,
            owner: msg.sender,
            ipfsHash: _ipfsHash,
            quantity: _quantity,
            price: _price,
            createdAt: block.timestamp,
            exists: true
        });
        emit BatchCreated(_id, msg.sender, _ipfsHash, _quantity, _price, block.timestamp);
    }

    function transferOwnership(string calldata _id, address newOwner) external {
        require(batches[_id].exists, "Batch does not exist");
        require(msg.sender == batches[_id].owner, "Only current owner can transfer");
        address oldOwner = batches[_id].owner;
        batches[_id].owner = newOwner;
        emit OwnershipTransferred(_id, oldOwner, newOwner, block.timestamp);
    }

    function logEvent(string calldata _id, Role _role, string calldata _eventHash, uint256 _quantity, uint256 _price) external {
        require(batches[_id].exists, "Batch does not exist");
        // optional: restrict who can log based on current owner or allow anyone
        events[_id].push(Event(_id, msg.sender, _role, _eventHash, _quantity, _price, block.timestamp));
        emit EventLogged(_id, msg.sender, _role, _eventHash, _quantity, _price, block.timestamp);
    }

    function getEvents(string calldata _id) external view returns (Event[] memory) {
        return events[_id];
    }
}
