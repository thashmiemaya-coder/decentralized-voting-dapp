import { BrowserProvider, Contract } from "ethers";
import VotingArtifact from "../contracts/Voting.json";

const CONTRACT_ADDRESS = import.meta.env.VITE_VOTING_CONTRACT_ADDRESS;

const SEPOLIA_CHAIN_ID = "0xaa36a7";

export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error(
      "MetaMask is not installed. Please install MetaMask to continue."
    );
  }

  // Check / switch to Sepolia
  const currentChainId = await window.ethereum.request({
    method: "eth_chainId",
  });

  if (currentChainId !== SEPOLIA_CHAIN_ID) {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
    } catch {
      throw new Error(
        "Please switch your MetaMask network to Sepolia."
      );
    }
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  if (!accounts || accounts.length === 0) {
    throw new Error("No MetaMask account was selected.");
  }

  return {
    address: accounts[0],
  };
};

export const getProvider = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed.");
  }

  return new BrowserProvider(window.ethereum);
};

export const getSigner = async () => {
  const provider = await getProvider();

  return await provider.getSigner();
};

export const getVotingContract = async () => {
  if (!CONTRACT_ADDRESS) {
    throw new Error("Voting contract address is not configured.");
  }

  const signer = await getSigner();

  return new Contract(
    CONTRACT_ADDRESS,
    VotingArtifact.abi,
    signer
  );
};

export const getVotingContractReadOnly = async () => {
  if (!CONTRACT_ADDRESS) {
    throw new Error("Voting contract address is not configured.");
  }

  const provider = await getProvider();

  return new Contract(
    CONTRACT_ADDRESS,
    VotingArtifact.abi,
    provider
  );
};