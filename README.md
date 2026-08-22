# Decentralized Voting Application

A blockchain-based decentralized voting DApp developed for the **Blockchain Fundamentals – Section 03 Group Assignment**.

The application allows an authorised organiser to create elections, whitelist eligible voter wallet addresses, prevent duplicate voting, allow voters to change their vote before the election deadline, and display voting results using genuine on-chain data.

The smart contract is deployed on the **Ethereum Sepolia Testnet**.

---

## Project Overview

Traditional electronic voting systems commonly depend on centralised servers and databases to manage elections, store votes and calculate results. This creates a central point of trust and may introduce concerns related to transparency, manipulation and auditability.

This project demonstrates how blockchain technology and smart contracts can be used to manage election rules and voting activity in a transparent and tamper-resistant environment.

The decentralized voting application supports:

- Authorised election creation
- Verified voter participation
- Voter whitelisting
- Duplicate-vote prevention
- Vote modification before the deadline
- Election time restrictions
- On-chain voting activity
- Automatic vote tallying
- Blockchain-based result retrieval
- MetaMask wallet integration
- Transparent and auditable election records

---

## Main Features

### Election Creation

Only the authorised organiser can create a new election.

Each election contains:

- Election ID
- Election title
- Candidate options
- Start time
- End time

The election information is stored through the deployed smart contract.

### Voter Authorisation

The organiser can whitelist approved Ethereum wallet addresses for a selected election.

Only authorised wallet addresses are permitted to participate in the voting process.

### Verified Voting

An approved voter can connect a MetaMask wallet and cast a vote during the valid election period.

The smart contract verifies the wallet address before accepting the vote.

### Duplicate Vote Prevention

The contract records whether a wallet address has already voted in a particular election.

A second independent `castVote()` attempt from the same wallet is rejected.

### Vote Modification

A voter who has already voted can change the selected candidate before the election deadline.

When a vote is changed:

1. The previous candidate's vote count is decreased.
2. The new candidate's vote count is increased.
3. The voter's current selection is updated.
4. A `VoteChanged` event is emitted.

### Automatic Results

Vote counts are maintained directly by the smart contract.

The frontend retrieves genuine on-chain results using the contract and displays candidate vote totals and percentages.

---

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + Vite | User interface and application routing |
| Smart Contract | Solidity 0.8.28 | Election and voting logic |
| Web3 Integration | ethers.js | Communication between React and the smart contract |
| Wallet | MetaMask | Wallet connection and transaction signing |
| Development Framework | Hardhat | Compilation, testing and deployment |
| Testing | Mocha / Hardhat | Smart contract unit testing |
| Blockchain Network | Ethereum Sepolia | Public testnet deployment |
| Version Control | Git and GitHub | Source code management and collaboration |

---

## System Architecture

The application follows the following communication flow:

```text
User / Organiser
       |
       v
React Frontend
       |
       v
ethers.js
       |
       v
MetaMask Wallet
       |
       v
Voting.sol Smart Contract
       |
       v
Ethereum Sepolia Blockchain
```

The React frontend provides the user interface, while ethers.js creates the connection between the frontend and blockchain.

MetaMask provides the connected Ethereum account and signs blockchain transactions.

The `Voting.sol` smart contract controls the main election and voting rules.

---

## Smart Contract

The main smart contract is located at:

```text
blockchain/contracts/Voting.sol
```

The contract contains the following main functions:

| Function | Purpose |
|---|---|
| `createElection()` | Creates a new election |
| `authoriseVoter()` | Whitelists a voter wallet address |
| `castVote()` | Records the first valid vote |
| `changeVote()` | Changes an existing vote before the deadline |
| `getCandidates()` | Returns election candidate information |
| `getResults()` | Returns candidate names and vote counts |

The contract also maintains mappings for:

- Eligible voters
- Voting status
- Current voter choice
- Candidate vote counts

---

## Smart Contract Events

The smart contract emits the following events:

```text
ElectionCreated
VoterAuthorised
VoteCast
VoteChanged
```

These events provide blockchain evidence of important election and voting actions.

Previous blockchain transactions remain part of the blockchain history, supporting transparency and auditability.

---

## Access Control and Security

The smart contract includes several controls to protect election operations.

### Organiser Access

Only the organiser can:

- Create elections
- Authorise voter addresses

### Voter Eligibility

Only whitelisted wallet addresses can cast votes.

### Duplicate Prevention

The `hasVoted` mapping prevents a wallet from casting more than one independent vote in the same election.

### Election Time Control

Voting and vote modification are only permitted within the configured election period.

### Input Validation

The contract validates:

- Election titles
- Candidate options
- Wallet addresses
- Candidate indexes
- Election IDs
- Start and end times

Sensitive information such as private keys, seed phrases and RPC credentials is not committed to GitHub.

---

## Deployed Smart Contract

**Network:** Ethereum Sepolia Testnet

**Smart Contract:** `Voting.sol`

**Contract Address:**

```text
0x61Ca462af09Eb6D23C92b874C25B6f048ffbeDA8
```

This address is public and is used by the React frontend to communicate with the deployed voting contract.

---

## Project Structure

```text
decentralized-voting-dapp/
│
├── blockchain/
│   ├── contracts/
│   │   └── Voting.sol
│   │
│   ├── ignition/
│   │   └── modules/
│   │       └── Voting.ts
│   │
│   ├── test/
│   │   └── Voting.ts
│   │
│   ├── hardhat.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contracts/
│   │   │   └── Voting.json
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   │   └── web3.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# Installation and Setup

## Prerequisites

Before running the project, install:

- Node.js
- npm
- Git
- MetaMask browser extension

MetaMask must be configured to use the **Ethereum Sepolia Testnet**.

---

## 1. Clone the Repository

```bash
git clone https://github.com/thashmiemaya-coder/decentralized-voting-dapp.git
```

Move into the project directory:

```bash
cd decentralized-voting-dapp
```

---

# Frontend Setup

## 2. Open the Frontend Folder

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

---

## 3. Configure the Contract Address

The repository contains:

```text
frontend/.env.example
```

Create a new `.env` file inside the `frontend` folder.

Add:

```env
VITE_VOTING_CONTRACT_ADDRESS=0x61Ca462af09Eb6D23C92b874C25B6f048ffbeDA8
```

The `.env` file is ignored by Git.

---

## 4. Run the Frontend

Run:

```bash
npm run dev
```

Vite will display a local development URL, normally similar to:

```text
http://localhost:5173
```

Open the displayed URL in a browser with MetaMask installed.

---

# MetaMask Setup

## 5. Connect MetaMask

1. Install the MetaMask browser extension.
2. Open MetaMask.
3. Select the Ethereum Sepolia Testnet.
4. Open the DApp.
5. Click the **Connect Wallet** button.
6. Select the required MetaMask account.
7. Approve the wallet connection request.

State-changing actions will require MetaMask transaction confirmation.

These include:

```text
Create Election
Authorise Voter
Cast Vote
Change Vote
```

---

# Smart Contract Setup

## 6. Open the Blockchain Folder

From the project root:

```bash
cd blockchain
```

Install dependencies:

```bash
npm install
```

---

## 7. Compile the Smart Contract

Run:

```bash
npx hardhat compile
```

The project uses:

```text
Solidity 0.8.28
```

---

## 8. Run Smart Contract Tests

Run:

```bash
npx hardhat test
```

The implemented test suite verifies:

- Deployer is assigned as organiser
- Organiser can create an election
- Organiser can authorise a voter
- Unauthorised voter is rejected
- Duplicate voting is rejected
- Voter can change a vote before the deadline
- Results are returned correctly

The completed project test suite produced:

```text
7 passing
```

---

# Sepolia Deployment

The smart contract was deployed to the Ethereum Sepolia public testnet using Hardhat Ignition.

The deployment module is located at:

```text
blockchain/ignition/modules/Voting.ts
```

A Sepolia deployment can be performed using:

```bash
npx hardhat ignition deploy ignition/modules/Voting.ts --network sepolia
```

A valid Sepolia RPC configuration, deployment wallet and sufficient Sepolia test ETH are required before deployment.

Private keys and deployment secrets must never be committed to GitHub.

---

# Application Workflow

## Organiser Workflow

```text
Connect MetaMask
      ↓
Open Admin Dashboard
      ↓
Create Election
      ↓
Confirm MetaMask Transaction
      ↓
Election Stored on Sepolia
      ↓
Authorise Voter
      ↓
Confirm MetaMask Transaction
      ↓
Voter Whitelisted
```

## Voter Workflow

```text
Connect MetaMask
      ↓
View Elections
      ↓
Select Election
      ↓
Select Candidate
      ↓
Cast Vote
      ↓
Confirm MetaMask Transaction
      ↓
Vote Recorded on Blockchain
      ↓
View Results
```

## Vote Modification Workflow

```text
Existing Vote
      ↓
Select Change Vote
      ↓
Choose New Candidate
      ↓
Confirm MetaMask Transaction
      ↓
Old Tally Decreased
      ↓
New Tally Increased
      ↓
Updated Results
```

---

# Testing the Complete DApp

A complete end-to-end test can be performed in the following order:

1. Connect MetaMask to Sepolia.
2. Connect the organiser wallet.
3. Create a new election.
4. Authorise a voter wallet address.
5. Open the election.
6. Cast the first valid vote.
7. Attempt to cast another independent vote from the same wallet.
8. Confirm that the duplicate vote is rejected.
9. Change the existing vote before the deadline.
10. Open the Results page.
11. Confirm that the old tally decreases.
12. Confirm that the new tally increases.
13. Review blockchain transaction activity.

---

# Current Test Evidence

During the Sepolia end-to-end test:

- A test election was successfully created.
- A wallet address was successfully authorised.
- A vote was successfully cast for **Alice**.
- A second independent vote attempt was rejected.
- The vote was successfully changed from **Alice** to **Bob**.
- The final displayed tally showed:

```text
Alice: 0 votes
Bob:   1 vote
```

Bob therefore represented:

```text
100% of recorded votes
```

This confirmed that the smart contract correctly updated the vote tally after a vote modification.

---

# Transaction Feedback

The frontend provides blockchain transaction status feedback.

Users can receive:

- Loading / pending messages
- Successful transaction messages
- Error messages
- Duplicate-voting errors
- Authorisation errors
- Network-related errors

This improves usability because blockchain transactions may take time to confirm.

---

# Transparency and Auditability

Election and voting operations are performed through the deployed smart contract.

The blockchain provides:

- Publicly verifiable transaction history
- Immutable transaction records
- Smart-contract controlled election rules
- On-chain vote counts
- Voting events
- Transparent election information

Although a changed vote updates the current tally, the earlier blockchain transaction remains part of the blockchain history.

---

# Gas and Scalability

Blockchain state-changing transactions require gas.

The main gas-consuming operations include:

```text
createElection()
authoriseVoter()
castVote()
changeVote()
```

Read-only operations such as retrieving election information and results do not require the user to submit a state-changing transaction.

The current application is designed for coursework-scale election demonstrations.

Possible future scalability improvements include:

- Layer-2 networks
- Off-chain indexing
- Event-based analytics
- Reduced on-chain storage
- Improved batching strategies

---

# Team Roles and Contributions

The project was completed as a group assignment with three main responsibility areas.

| Team Member | Role | Main Responsibilities |
|---|---|---|
| [Member 1 Name] | Smart Contract Lead | Solidity smart contract, on-chain data model and smart contract testing |
| [Member 2 Name] | Frontend & Web3 Lead | React frontend, MetaMask integration and blockchain contract calls |
| [Member 3 Name] | Integration & QA Lead | Deployment, testing, results/dashboard validation and technical report coordination |

The roles were allowed to overlap so that team members could contribute to integration and gain practical blockchain development experience.

> Replace `[Member 1 Name]`, `[Member 2 Name]` and `[Member 3 Name]` with the actual team member names before final submission.

---

# Security Notice

Never commit or share:

```text
MetaMask seed phrases
Private keys
Deployment private keys
RPC secrets
API secrets
```

The project uses environment configuration and Git ignore rules to prevent sensitive files from being committed.

---

# Repository

GitHub Repository:

```text
https://github.com/thashmiemaya-coder/decentralized-voting-dapp
```

---

# Network Information

```text
Blockchain: Ethereum
Network: Sepolia Testnet
Smart Contract: Voting.sol
Contract Address: 0x61Ca462af09Eb6D23C92b874C25B6f048ffbeDA8
Solidity Version: 0.8.28
```

---

# Conclusion

The Decentralized Voting Application demonstrates a complete blockchain DApp workflow using React, ethers.js, MetaMask, Solidity, Hardhat and the Ethereum Sepolia test network.

The implemented system supports authorised election creation, verified voting, duplicate-vote prevention, vote modification before the deadline, blockchain-based activity recording and automatic result calculation.

The project demonstrates how smart contracts can enforce election rules and maintain transparent and auditable voting data without relying on a traditional centralised database for vote processing.
