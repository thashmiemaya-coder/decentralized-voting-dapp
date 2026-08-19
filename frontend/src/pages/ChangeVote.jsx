import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";
import {
  connectWallet,
  getVotingContract,
  getVotingContractReadOnly,
} from "../utils/web3";

function ChangeVote() {
  const { id } = useParams();

  const [candidates, setCandidates] = useState([]);
  const [currentVoteIndex, setCurrentVoteIndex] = useState(null);
  const [newVoteIndex, setNewVoteIndex] = useState("");
  const [deadline, setDeadline] = useState(null);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    const loadVoteDetails = async () => {
      try {
        setIsLoading(true);

        if (!window.ethereum) {
          throw new Error("MetaMask is not installed.");
        }

        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (!accounts || accounts.length === 0) {
          throw new Error("Please connect your MetaMask wallet.");
        }

        const voterAddress = accounts[0];

        const contract = await getVotingContractReadOnly();

        // Check whether current wallet has already voted
        const hasVoted = await contract.hasVoted(
          Number(id),
          voterAddress
        );

        if (!hasVoted) {
          setStatus({
            type: "error",
            message:
              "This wallet has not voted in this election yet.",
          });

          return;
        }

        // Load election details
        const electionData = await contract.elections(Number(id));

        const endTime = Number(electionData[3]);

        setDeadline(endTime);

        // Load candidates
        const candidateNames = await contract.getCandidates(
          Number(id)
        );

        setCandidates(candidateNames);

        // Load current vote index
        const currentChoice = await contract.voterChoice(
          Number(id),
          voterAddress
        );

        setCurrentVoteIndex(Number(currentChoice));
      } catch (error) {
        console.error("Load vote details error:", error);

        setStatus({
          type: "error",
          message:
            error?.message ||
            "Unable to load your current vote.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadVoteDetails();
  }, [id]);

  const formatDate = (timestamp) => {
    if (!timestamp) {
      return "";
    }

    return new Date(timestamp * 1000).toLocaleString();
  };

  const handleChangeVote = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (newVoteIndex === "") {
      setStatus({
        type: "error",
        message: "Please select a new candidate.",
      });

      return;
    }

    if (Number(newVoteIndex) === currentVoteIndex) {
      setStatus({
        type: "error",
        message: "Please select a different candidate.",
      });

      return;
    }

    const currentTime = Math.floor(Date.now() / 1000);

    if (deadline && currentTime > deadline) {
      setStatus({
        type: "error",
        message:
          "The election deadline has passed. You can no longer change your vote.",
      });

      return;
    }

    try {
      setIsChanging(true);

      setStatus({
        type: "loading",
        message:
          "Please confirm the vote change transaction in MetaMask.",
      });

      await connectWallet();

      const contract = await getVotingContract();

      const transaction = await contract.changeVote(
        Number(id),
        Number(newVoteIndex)
      );

      setStatus({
        type: "loading",
        message:
          "Vote change submitted. Waiting for blockchain confirmation...",
      });

      await transaction.wait();

      const oldCandidate = candidates[currentVoteIndex];
      const newCandidate = candidates[Number(newVoteIndex)];

      setCurrentVoteIndex(Number(newVoteIndex));
      setNewVoteIndex("");

      setStatus({
        type: "success",
        message: `Vote successfully changed from ${oldCandidate} to ${newCandidate} on the Sepolia blockchain.`,
      });
    } catch (error) {
      console.error("Change vote error:", error);

      let errorMessage =
        "Failed to change your vote. Please try again.";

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
        fullError.includes("not authorised") ||
        fullError.includes("not authorized")
      ) {
        errorMessage =
          "This wallet is not authorised for this election.";
      } else if (
        fullError.includes("You have not voted yet")
      ) {
        errorMessage =
          "This wallet has not voted yet.";
      } else if (
        fullError.includes("Election has ended")
      ) {
        errorMessage =
          "The election has ended. Your vote can no longer be changed.";
      } else if (
        fullError.includes("different candidate")
      ) {
        errorMessage =
          "Please select a different candidate.";
      }

      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsChanging(false);
    }
  };

  if (isLoading) {
    return (
      <section className="change-vote-page">
        <div className="change-vote-container">
          <StatusMessage
            type="loading"
            message="Loading your vote from the Sepolia blockchain..."
          />
        </div>
      </section>
    );
  }

  const currentVote =
    currentVoteIndex !== null
      ? candidates[currentVoteIndex]
      : "";

  return (
    <section className="change-vote-page">
      <div className="change-vote-container">

        <div className="change-vote-header">
          <span className="section-badge">
            Election #{id}
          </span>

          <h1>
            Change Your <span>Vote</span>
          </h1>

          <p>
            You can update your selection before the election deadline.
          </p>
        </div>

        <div className="change-vote-card">

          {currentVote && (
            <div className="current-vote-box">
              <span>Your Current Vote</span>

              <div className="current-candidate">

                <div className="candidate-avatar">
                  {currentVote.charAt(0)}
                </div>

                <div>
                  <h3>{currentVote}</h3>
                  <p>Current selected candidate</p>
                </div>

                <div className="current-check">
                  ✓
                </div>

              </div>
            </div>
          )}

          <form onSubmit={handleChangeVote}>

            <h2>Select a New Candidate</h2>

            <p className="change-help-text">
              Select another candidate to replace your current vote.
            </p>

            <div className="change-candidate-list">

              {candidates.map((candidate, index) => (
                <label
                  key={index}
                  className={`change-candidate-card ${
                    newVoteIndex === String(index)
                      ? "change-candidate-selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="newVote"
                    value={index}
                    checked={
                      newVoteIndex === String(index)
                    }
                    onChange={(e) =>
                      setNewVoteIndex(e.target.value)
                    }
                  />

                  <div className="candidate-avatar">
                    {candidate.charAt(0)}
                  </div>

                  <div className="candidate-info">
                    <h3>{candidate}</h3>

                    <p>
                      Candidate for Election #{id}
                    </p>
                  </div>

                  <div className="candidate-check">
                    ✓
                  </div>

                </label>
              ))}

            </div>

            <div className="deadline-warning">
              <span>⏱</span>

              <div>
                <strong>Voting Deadline</strong>

                <p>
                  Vote changes are only allowed before{" "}
                  {formatDate(deadline)}.
                </p>
              </div>
            </div>

            <div className="blockchain-warning">
              <span>🔗</span>

              <p>
                Your vote change will require MetaMask confirmation
                and will be recorded on the Sepolia blockchain.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="change-vote-btn"
              disabled={isChanging || !currentVote}
            >
              {isChanging
                ? "Changing Vote..."
                : "Change Vote"}
            </button>

            <Link
              to={`/vote/${id}`}
              className="back-election-link"
            >
              ← Back to Voting
            </Link>

          </form>

        </div>

      </div>
    </section>
  );
}

export default ChangeVote;