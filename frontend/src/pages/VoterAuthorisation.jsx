import { useEffect, useState } from "react";
import StatusMessage from "../components/StatusMessage";
import {
  connectWallet,
  getVotingContract,
  getVotingContractReadOnly,
} from "../utils/web3";

function VoterAuthorisation() {
  const [walletAddress, setWalletAddress] = useState("");
  const [electionId, setElectionId] = useState("");
  const [elections, setElections] = useState([]);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingElections, setIsLoadingElections] =
    useState(true);

  // Load all elections from the blockchain
  useEffect(() => {
    const loadElections = async () => {
      try {
        setIsLoadingElections(true);

        const contract =
          await getVotingContractReadOnly();

        const loadedElections = [];

        // Check election IDs starting from 1
        for (let electionId = 1; electionId <= 20; electionId++) {
          try {
            const electionData =
              await contract.elections(electionId);

            const [
              id,
              title,
              startTime,
              endTime,
              exists,
            ] = electionData;

            if (exists) {
              loadedElections.push({
                id: Number(id),
                title,
                startTime: Number(startTime),
                endTime: Number(endTime),
              });
            }
          } catch {
            // Ignore IDs that do not exist
          }
        }

        setElections(loadedElections);
      } catch (error) {
        console.error(
          "Load elections error:",
          error
        );

        setStatus({
          type: "error",
          message:
            "Unable to load elections from the blockchain.",
        });
      } finally {
        setIsLoadingElections(false);
      }
    };

    loadElections();
  }, []);

  const handleAuthorise = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (!walletAddress || !electionId) {
      setStatus({
        type: "error",
        message: "Please complete all fields.",
      });

      return;
    }

    const walletPattern =
      /^0x[a-fA-F0-9]{40}$/;

    if (!walletPattern.test(walletAddress.trim())) {
      setStatus({
        type: "error",
        message:
          "Please enter a valid Ethereum wallet address.",
      });

      return;
    }

    try {
      setIsLoading(true);

      setStatus({
        type: "loading",
        message:
          "Please confirm the transaction in MetaMask.",
      });

      await connectWallet();

      const contract =
        await getVotingContract();

      const transaction =
        await contract.authoriseVoter(
          Number(electionId),
          walletAddress.trim()
        );

      setStatus({
        type: "loading",
        message:
          "Transaction submitted. Waiting for blockchain confirmation...",
      });

      await transaction.wait();

      setStatus({
        type: "success",
        message:
          "Voter successfully authorised on the Sepolia blockchain.",
      });

      setWalletAddress("");
    } catch (error) {
      console.error(
        "Authorise voter error:",
        error
      );

      let errorMessage =
        "Failed to authorise voter. Please try again.";

      const fullError =
        error?.shortMessage ||
        error?.reason ||
        error?.info?.error?.message ||
        error?.message ||
        "";

      if (error?.code === 4001) {
        errorMessage =
          "MetaMask transaction was rejected.";
      } else if (
        fullError.includes("Only organiser")
      ) {
        errorMessage =
          "Only the organiser wallet can authorise voters.";
      } else if (
        fullError.includes(
          "Election does not exist"
        )
      ) {
        errorMessage =
          "The selected election does not exist.";
      }

      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="authorise-page">
      <div className="authorise-container">

        <div className="authorise-header">
          <span className="section-badge">
            Organiser Access
          </span>

          <h1>
            Authorise a <span>Voter</span>
          </h1>

          <p>
            Add an approved blockchain wallet address to the election
            whitelist.
          </p>
        </div>

        <div className="authorise-layout">

          <div className="authorise-info-card">
            <div className="authorise-icon">
              🛡
            </div>

            <h2>Verified Voting</h2>

            <p>
              Only approved blockchain wallet addresses should be allowed
              to participate in an election.
            </p>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>Wallet Verification</strong>

                <p>
                  Each voter is identified by a blockchain address.
                </p>
              </div>
            </div>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>Controlled Access</strong>

                <p>
                  Only whitelisted addresses can cast a vote.
                </p>
              </div>
            </div>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>Secure Elections</strong>

                <p>
                  Unauthorised wallets are rejected by the smart contract.
                </p>
              </div>
            </div>
          </div>

          <form
            className="authorise-form"
            onSubmit={handleAuthorise}
          >

            <h2>Add Eligible Voter</h2>

            <p className="authorise-form-description">
              Enter the voter's wallet address and select the election.
            </p>

            <div className="form-group">
              <label>Election</label>

              <select
                value={electionId}
                onChange={(e) =>
                  setElectionId(e.target.value)
                }
                disabled={isLoadingElections}
                required
              >
                <option value="">
                  {isLoadingElections
                    ? "Loading elections..."
                    : "Select an election"}
                </option>

                {elections.map((election) => (
                  <option
                    key={election.id}
                    value={election.id}
                  >
                    {election.title} — Election #{election.id}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                Voter Wallet Address
              </label>

              <input
                type="text"
                placeholder="0x..."
                value={walletAddress}
                onChange={(e) =>
                  setWalletAddress(e.target.value)
                }
                required
              />
            </div>

            <div className="wallet-example">
              <span>🔗</span>

              <p>
                Enter the voter's Ethereum wallet address exactly as
                provided.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="authorise-voter-btn"
              disabled={
                isLoading ||
                isLoadingElections ||
                elections.length === 0
              }
            >
              {isLoading
                ? "Authorising Voter..."
                : "🛡 Authorise Voter"}
            </button>

            <p className="authorise-note">
              MetaMask confirmation is required and the voter
              authorisation will be recorded on Sepolia.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
}

export default VoterAuthorisation;