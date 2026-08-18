import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";

function ChangeVote() {
  const { id } = useParams();

  const [currentVote] = useState("Alice Johnson");
  const [newVote, setNewVote] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const candidates = [
    "Alice Johnson",
    "Bob Smith",
    "Charlie Brown",
  ];

  const handleChangeVote = (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (!newVote) {
      setStatus({
        type: "error",
        message: "Please select a new candidate.",
      });

      return;
    }

    if (newVote === currentVote) {
      setStatus({
        type: "error",
        message: "Please select a different candidate.",
      });

      return;
    }

    setStatus({
      type: "success",
      message: `Vote updated from ${currentVote} to ${newVote}.`,
    });

    // Later:
    // Smart contract changeVote() function
    // can be connected here.
  };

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

          <form onSubmit={handleChangeVote}>

            <h2>Select a New Candidate</h2>

            <p className="change-help-text">
              Select another candidate to replace your current vote.
            </p>

            <div className="change-candidate-list">

              {candidates.map((candidate) => (
                <label
                  key={candidate}
                  className={`change-candidate-card ${
                    newVote === candidate
                      ? "change-candidate-selected"
                      : ""
                  }`}
                >

                  <input
                    type="radio"
                    name="newVote"
                    value={candidate}
                    checked={newVote === candidate}
                    onChange={(e) =>
                      setNewVote(e.target.value)
                    }
                  />

                  <div className="candidate-avatar">
                    {candidate.charAt(0)}
                  </div>

                  <div className="candidate-info">
                    <h3>{candidate}</h3>
                    <p>Student Council Candidate</p>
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
                  Vote changes are only allowed before
                  20 Aug 2026.
                </p>
              </div>
            </div>

            <div className="blockchain-warning">
              <span>🔗</span>

              <p>
                Your vote change will require MetaMask confirmation
                once the smart contract is connected.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="change-vote-btn"
            >
              Change Vote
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