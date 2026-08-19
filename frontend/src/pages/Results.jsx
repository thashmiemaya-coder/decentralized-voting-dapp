import { useEffect, useState } from "react";
import StatusMessage from "../components/StatusMessage";
import { getVotingContractReadOnly } from "../utils/web3";

function Results() {
  const [election, setElection] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const loadResults = async () => {
      try {
        setLoading(true);

        const contract = await getVotingContractReadOnly();

        // Get the latest election ID
        const electionCount = await contract.electionCount();

        if (Number(electionCount) === 0) {
          setStatus({
            type: "error",
            message: "No elections have been created yet.",
          });

          return;
        }

        const electionId = Number(electionCount);

        // Get election information
        const electionData = await contract.elections(electionId);

        const [
          id,
          title,
          startTime,
          endTime,
          exists,
        ] = electionData;

        if (!exists) {
          throw new Error("Election does not exist.");
        }

        // Get candidates and vote counts from smart contract
        const resultData = await contract.getResults(electionId);

        const candidateNames = resultData[0];
        const voteCounts = resultData[1];

        const totalVotes = voteCounts.reduce(
          (total, votes) => total + Number(votes),
          0
        );

        const formattedResults = candidateNames.map(
          (name, index) => {
            const votes = Number(voteCounts[index]);

            const percentage =
              totalVotes > 0
                ? (votes / totalVotes) * 100
                : 0;

            return {
              id: index,
              name,
              votes,
              percentage,
            };
          }
        );

        const now = Math.floor(Date.now() / 1000);

        let electionStatus = "Upcoming";

        if (
          now >= Number(startTime) &&
          now <= Number(endTime)
        ) {
          electionStatus = "Active";
        } else if (now > Number(endTime)) {
          electionStatus = "Completed";
        }

        setElection({
          id: Number(id),
          title,
          startTime: Number(startTime),
          endTime: Number(endTime),
          status: electionStatus,
        });

        setResults(formattedResults);
      } catch (error) {
        console.error("Load results error:", error);

        setStatus({
          type: "error",
          message:
            "Unable to load election results from the Sepolia blockchain.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadResults();
  }, []);

  if (loading) {
    return (
      <section className="results-page">
        <div className="results-container">
          <StatusMessage
            type="loading"
            message="Loading results from the Sepolia blockchain..."
          />
        </div>
      </section>
    );
  }

  if (!election) {
    return (
      <section className="results-page">
        <div className="results-container">
          <StatusMessage
            type={status.type}
            message={status.message}
          />
        </div>
      </section>
    );
  }

  const totalVotes = results.reduce(
    (total, candidate) => total + candidate.votes,
    0
  );

  const leader =
    totalVotes > 0
      ? results.reduce((prev, current) =>
          prev.votes > current.votes ? prev : current
        )
      : null;

  return (
    <section className="results-page">
      <div className="results-container">

        <div className="results-header">
          <span className="section-badge">
            Blockchain Verified Results
          </span>

          <h1>
            Election <span>Results</span>
          </h1>

          <p>
            View transparent and automatically calculated voting results
            recorded on the Sepolia blockchain.
          </p>
        </div>

        <StatusMessage
          type={status.type}
          message={status.message}
        />

        <div className="result-summary">

          <div className="summary-card">
            <span>Total Votes</span>
            <h2>{totalVotes}</h2>
          </div>

          <div className="summary-card">
            <span>Candidates</span>
            <h2>{results.length}</h2>
          </div>

          <div className="summary-card">
            <span>Status</span>

            <h2 className="completed-text">
              {election.status}
            </h2>
          </div>

        </div>

        <div className="results-main-card">

          <div className="results-title-row">
            <div>
              <h2>{election.title}</h2>

              <p>
                Election #{election.id} blockchain results
              </p>
            </div>

            <span className="result-status">
              ✓ Blockchain Verified
            </span>
          </div>

          {leader && (
            <div className="winner-card">

              <div className="winner-icon">
                🏆
              </div>

              <div>
                <span>
                  {election.status === "Completed"
                    ? "Winner"
                    : "Current Leader"}
                </span>

                <h2>
                  {leader.name}
                </h2>

                <p>
                  {leader.votes}{" "}
                  {leader.votes === 1 ? "vote" : "votes"} ·{" "}
                  {leader.percentage.toFixed(1)}%
                </p>
              </div>

            </div>
          )}

          {totalVotes === 0 && (
            <StatusMessage
              type="loading"
              message="No votes have been recorded yet."
            />
          )}

          <div className="results-list">

            {results.map((candidate) => (
              <div
                className="result-row"
                key={candidate.id}
              >

                <div className="result-candidate">

                  <div className="result-avatar">
                    {candidate.name.charAt(0)}
                  </div>

                  <div>
                    <h3>
                      {candidate.name}
                    </h3>

                    <p>
                      {candidate.votes}{" "}
                      {candidate.votes === 1
                        ? "vote"
                        : "votes"}
                    </p>
                  </div>

                </div>

                <div className="result-progress-area">

                  <div className="result-percentage">
                    {candidate.percentage.toFixed(1)}%
                  </div>

                  <div className="progress-track">

                    <div
                      className="progress-bar"
                      style={{
                        width: `${candidate.percentage}%`,
                      }}
                    ></div>

                  </div>

                </div>

              </div>
            ))}

          </div>

          <div className="audit-note">
            <span>🔗</span>

            <div>
              <strong>
                Transparent & Auditable
              </strong>

              <p>
                These results are retrieved directly from the
                deployed voting smart contract on the Sepolia
                blockchain.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Results;