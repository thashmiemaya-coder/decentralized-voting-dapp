import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";
import {
  connectWallet,
  getVotingContract,
  getVotingContractReadOnly,
} from "../utils/web3";

function Voting() {
  const { id } = useParams();

  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidateIndex, setSelectedCandidateIndex] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingElection, setIsLoadingElection] = useState(true);

  // Load real election data from Sepolia
  useEffect(() => {
    const loadElection = async () => {
      try {
        setIsLoadingElection(true);

        const contract = await getVotingContractReadOnly();

        const electionData = await contract.elections(Number(id));

        const [
          electionId,
          electionTitle,
          electionStartTime,
          electionEndTime,
          exists,
        ] = electionData;

        if (!exists) {
          throw new Error("Election does not exist.");
        }

        const candidateNames = await contract.getCandidates(Number(id));

        setElection({
          id: Number(electionId),
          title: electionTitle,
          startTime: Number(electionStartTime),
          endTime: Number(electionEndTime),
        });

        setCandidates(
          candidateNames.map((name, index) => ({
            id: index,
            name,
            description: `Candidate for ${electionTitle}`,
          }))
        );
      } catch (error) {
        console.error("Load election error:", error);

        setStatus({
          type: "error",
          message:
            "Unable to load this election from the blockchain.",
        });
      } finally {
        setIsLoadingElection(false);
      }
    };

    loadElection();
  }, [id]);

  const getElectionStatus = () => {
    if (!election) {
      return "";
    }

    const currentTime = Math.floor(Date.now() / 1000);

    if (currentTime < election.startTime) {
      return "Upcoming";
    }

    if (currentTime > election.endTime) {
      return "Ended";
    }

    return "Active";
  };

  const formatDate = (timestamp) => {
    if (!timestamp) {
      return "";
    }

    return new Date(timestamp * 1000).toLocaleString();
  };

  const handleVote = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (selectedCandidateIndex === "") {
      setStatus({
        type: "error",
        message: "Please select a candidate before voting.",
      });

      return;
    }

    if (getElectionStatus() !== "Active") {
      setStatus({
        type: "error",
        message: "Voting is not currently active for this election.",
      });

      return;
    }

    try {
      setIsLoading(true);

      setStatus({
        type: "loading",
        message: "Please confirm your vote in MetaMask.",
      });

      // Connect current MetaMask wallet
      await connectWallet();

      // Get smart contract with current wallet signer
      const contract = await getVotingContract();

      // Send vote transaction
      const transaction = await contract.castVote(
        Number(id),
        Number(selectedCandidateIndex)
      );

      setStatus({
        type: "loading",
        message:
          "Vote submitted. Waiting for blockchain confirmation...",
      });

      // Wait for Sepolia confirmation
      await transaction.wait();

      const selectedCandidate =
        candidates[Number(selectedCandidateIndex)];

      setStatus({
        type: "success",
        message: `Your vote for ${selectedCandidate.name} was successfully recorded on the Sepolia blockchain.`,
      });
    } catch (error) {
      console.error("Cast vote error:", error);

      let errorMessage =
        "Failed to cast your vote. Please try again.";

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
          "This wallet is not authorised to vote in this election.";
      } else if (
        fullError.includes("already voted")
      ) {
        errorMessage =
          "This wallet has already voted in this election.";
      } else if (
        fullError.includes("Election has not started")
      ) {
        errorMessage =
          "This election has not started yet.";
      } else if (
        fullError.includes("Election has ended")
      ) {
        errorMessage =
          "This election has already ended.";
      } else if (
        fullError.includes("Invalid candidate")
      ) {
        errorMessage =
          "The selected candidate is invalid.";
      }

      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingElection) {
    return (
      <section className="voting-page">
        <div className="voting-container">
          <StatusMessage
            type="loading"
            message="Loading election from the Sepolia blockchain..."
          />
        </div>
      </section>
    );
  }

  if (!election) {
    return (
      <section className="voting-page">
        <div className="voting-container">
          <StatusMessage
            type="error"
            message="Election could not be loaded."
          />

          <Link
            to="/elections"
            className="back-election-link"
          >
            ← Back to Elections
          </Link>
        </div>
      </section>
    );
  }

  const electionStatus = getElectionStatus();

  return (
    <section className="voting-page">
      <div className="voting-container">

        <div className="voting-header">
          <span className="section-badge">
            Election #{id}
          </span>

          <h1>
            Cast Your <span>Vote</span>
          </h1>

          <p>
            Select one candidate and securely submit your vote through
            the blockchain.
          </p>
        </div>

        <div className="voting-layout">

          <div className="election-details-card">

            <div className="election-detail-icon">
              ✓
            </div>

            <h2>
              {election.title}
            </h2>

            <p>
              Select your preferred candidate and submit your vote
              securely through Sepolia.
            </p>

            <div className="detail-row">
              <span>Status</span>

              <strong
                className={
                  electionStatus === "Active"
                    ? "active-text"
                    : ""
                }
              >
                {electionStatus}
              </strong>
            </div>

            <div className="detail-row">
              <span>Election ID</span>

              <strong>
                #{election.id}
              </strong>
            </div>

            <div className="detail-row">
              <span>Start Time</span>

              <strong>
                {formatDate(election.startTime)}
              </strong>
            </div>

            <div className="detail-row">
              <span>Deadline</span>

              <strong>
                {formatDate(election.endTime)}
              </strong>
            </div>

            <div className="security-note">
              🔐 Only verified wallet addresses can vote.
            </div>

          </div>

          <form
            className="candidate-panel"
            onSubmit={handleVote}
          >

            <div className="candidate-panel-header">

              <div>
                <h2>Select a Candidate</h2>

                <p>
                  You can select only one candidate.
                </p>
              </div>

              <span className="verified-badge">
                ✓ Verified Voting
              </span>

            </div>

            <div className="candidate-list">

              {candidates.map((candidate) => (
                <label
                  key={candidate.id}
                  className={`candidate-card ${
                    selectedCandidateIndex ===
                    String(candidate.id)
                      ? "candidate-selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="candidate"
                    value={candidate.id}
                    checked={
                      selectedCandidateIndex ===
                      String(candidate.id)
                    }
                    onChange={(e) =>
                      setSelectedCandidateIndex(
                        e.target.value
                      )
                    }
                  />

                  <div className="candidate-avatar">
                    {candidate.name.charAt(0)}
                  </div>

                  <div className="candidate-info">
                    <h3>
                      {candidate.name}
                    </h3>

                    <p>
                      {candidate.description}
                    </p>
                  </div>

                  <div className="candidate-check">
                    ✓
                  </div>

                </label>
              ))}

            </div>

            <div className="vote-warning">
              <span>⚡</span>

              <p>
                Your vote will require MetaMask confirmation and
                will be recorded on the Sepolia blockchain.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="cast-vote-btn"
              disabled={
                isLoading ||
                electionStatus !== "Active"
              }
            >
              {isLoading
                ? "Submitting Vote..."
                : "Cast Vote"}
            </button>

            <p className="change-vote-message">
              You can change your vote before the election deadline.
            </p>

            <Link
              to={`/change-vote/${id}`}
              className="change-vote-link"
            >
              Change My Vote
            </Link>

            <Link
              to="/elections"
              className="back-election-link"
            >
              ← Back to Elections
            </Link>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Voting;