import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";

function Voting() {
  const { id } = useParams();

  const [selectedCandidate, setSelectedCandidate] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const candidates = [
    {
      id: 1,
      name: "Alice Johnson",
      description: "Candidate for Student Council President",
    },
    {
      id: 2,
      name: "Bob Smith",
      description: "Candidate for Student Council President",
    },
    {
      id: 3,
      name: "Charlie Brown",
      description: "Candidate for Student Council President",
    },
  ];

  const handleVote = (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (!selectedCandidate) {
      setStatus({
        type: "error",
        message: "Please select a candidate before voting.",
      });

      return;
    }

    setStatus({
      type: "success",
      message: `Vote selected for ${selectedCandidate}.`,
    });

    // Later:
    // Smart contract castVote() function
    // can be connected here.
  };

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
              Student Council Election 2026
            </h2>

            <p>
              Vote for your preferred candidate for the next Student
              Council President.
            </p>

            <div className="detail-row">
              <span>Status</span>

              <strong className="active-text">
                Active
              </strong>
            </div>

            <div className="detail-row">
              <span>Election ID</span>

              <strong>
                #{id}
              </strong>
            </div>

            <div className="detail-row">
              <span>Deadline</span>

              <strong>
                20 Aug 2026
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
                    selectedCandidate === candidate.name
                      ? "candidate-selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="candidate"
                    value={candidate.name}
                    checked={
                      selectedCandidate === candidate.name
                    }
                    onChange={(e) =>
                      setSelectedCandidate(e.target.value)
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
                Your vote will require confirmation through
                MetaMask once the smart contract is connected.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="cast-vote-btn"
            >
              Cast Vote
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