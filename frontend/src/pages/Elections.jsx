import { Link } from "react-router-dom";

function Elections() {
  const elections = [
    {
      id: 1,
      title: "Student Council Election 2026",
      description: "Vote for the next student council representative.",
      status: "Active",
      deadline: "20 Aug 2026",
    },
    {
      id: 2,
      title: "Best Final Year Project",
      description: "Choose the best student project of the year.",
      status: "Active",
      deadline: "21 Aug 2026",
    },
    {
      id: 3,
      title: "Tech Club President Election",
      description: "Vote for the next Tech Club President.",
      status: "Upcoming",
      deadline: "25 Aug 2026",
    },
  ];

  return (
    <section className="elections-page">
      <div className="page-heading">
        <span className="section-badge">Live Blockchain Elections</span>

        <h1>
          Explore <span>Elections</span>
        </h1>

        <p>
          View active voting campaigns and securely cast your vote using your
          blockchain wallet.
        </p>
      </div>

      <div className="election-grid">
        {elections.map((election) => (
          <div className="election-card" key={election.id}>
            <div className="election-card-top">
              <div className="election-icon">✓</div>

              <span
                className={
                  election.status === "Active"
                    ? "status-badge active-status"
                    : "status-badge upcoming-status"
                }
              >
                {election.status}
              </span>
            </div>

            <h2>{election.title}</h2>

            <p className="election-description">
              {election.description}
            </p>

            <div className="election-info">
              <div>
                <span>Election ID</span>
                <strong>#{election.id}</strong>
              </div>

              <div>
                <span>Deadline</span>
                <strong>{election.deadline}</strong>
              </div>
            </div>

            <Link
              to={`/vote/${election.id}`}
              className="vote-now-btn"
            >
              View & Vote →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Elections;