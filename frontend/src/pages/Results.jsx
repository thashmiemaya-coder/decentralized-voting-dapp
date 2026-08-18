function Results() {
  const results = [
    {
      id: 1,
      name: "Alice Johnson",
      votes: 120,
      percentage: 40,
    },
    {
      id: 2,
      name: "Bob Smith",
      votes: 80,
      percentage: 26.7,
    },
    {
      id: 3,
      name: "Charlie Brown",
      votes: 70,
      percentage: 23.3,
    },
    {
      id: 4,
      name: "Diana Prince",
      votes: 30,
      percentage: 10,
    },
  ];

  const totalVotes = results.reduce(
    (total, candidate) => total + candidate.votes,
    0
  );

  const winner = results.reduce((prev, current) =>
    prev.votes > current.votes ? prev : current
  );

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
            recorded through the blockchain.
          </p>
        </div>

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
            <h2 className="completed-text">Completed</h2>
          </div>
        </div>

        <div className="results-main-card">
          <div className="results-title-row">
            <div>
              <h2>Student Council Election 2026</h2>
              <p>Final election results</p>
            </div>

            <span className="result-status">
              ✓ Blockchain Verified
            </span>
          </div>

          <div className="winner-card">
            <div className="winner-icon">🏆</div>

            <div>
              <span>Winner</span>
              <h2>{winner.name}</h2>
              <p>
                {winner.votes} votes · {winner.percentage}%
              </p>
            </div>
          </div>

          <div className="results-list">
            {results.map((candidate) => (
              <div className="result-row" key={candidate.id}>
                <div className="result-candidate">
                  <div className="result-avatar">
                    {candidate.name.charAt(0)}
                  </div>

                  <div>
                    <h3>{candidate.name}</h3>
                    <p>{candidate.votes} votes</p>
                  </div>
                </div>

                <div className="result-progress-area">
                  <div className="result-percentage">
                    {candidate.percentage}%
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
              <strong>Transparent & Auditable</strong>
              <p>
                Final results will be retrieved directly from the voting smart
                contract after blockchain integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Results;