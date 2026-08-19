import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";
import { getVotingContractReadOnly } from "../utils/web3";

function AdminDashboard() {
  const [elections, setElections] = useState([]);
  const [totalElections, setTotalElections] = useState(0);
  const [activeElections, setActiveElections] = useState(0);
  const [totalVotes, setTotalVotes] = useState(0);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);

        const contract = await getVotingContractReadOnly();

        const count = Number(await contract.electionCount());

        setTotalElections(count);

        const electionList = [];
        let activeCount = 0;
        let voteTotal = 0;

        const currentTime = Math.floor(Date.now() / 1000);

        for (let i = 1; i <= count; i++) {
          const electionData = await contract.elections(i);

          const [
            electionId,
            title,
            startTime,
            endTime,
            exists,
          ] = electionData;

          if (!exists) {
            continue;
          }

          const start = Number(startTime);
          const end = Number(endTime);

          let electionStatus = "Upcoming";

          if (
            currentTime >= start &&
            currentTime <= end
          ) {
            electionStatus = "Active";
            activeCount++;
          } else if (currentTime > end) {
            electionStatus = "Completed";
          }

          // Get real vote totals
          const resultData = await contract.getResults(i);
          const voteCounts = resultData[1];

          const electionVotes = voteCounts.reduce(
            (total, votes) => total + Number(votes),
            0
          );

          voteTotal += electionVotes;

          electionList.push({
            id: Number(electionId),
            title,
            status: electionStatus,
            startTime: start,
            endTime: end,
            votes: electionVotes,
          });
        }

        setActiveElections(activeCount);
        setTotalVotes(voteTotal);

        // Most recent elections first
        setElections(electionList.reverse());
      } catch (error) {
        console.error("Dashboard load error:", error);

        setStatus({
          type: "error",
          message:
            "Unable to load dashboard data from the Sepolia blockchain.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  if (loading) {
    return (
      <section className="admin-page">
        <div className="admin-container">
          <StatusMessage
            type="loading"
            message="Loading dashboard data from the Sepolia blockchain..."
          />
        </div>
      </section>
    );
  }

  return (
    <section className="admin-page">
      <div className="admin-container">

        <div className="admin-header">
          <span className="section-badge">
            Organiser Panel
          </span>

          <h1>
            Admin <span>Dashboard</span>
          </h1>

          <p>
            Manage elections, authorised voters and blockchain voting
            results from one place.
          </p>
        </div>

        <StatusMessage
          type={status.type}
          message={status.message}
        />

        <div className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              🗳
            </div>

            <div>
              <span>Total Elections</span>
              <h2>{totalElections}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              ✓
            </div>

            <div>
              <span>Active Elections</span>
              <h2>{activeElections}</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              👥
            </div>

            <div>
              <span>Voter Access</span>
              <h2>On-chain</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              📊
            </div>

            <div>
              <span>Total Votes</span>
              <h2>{totalVotes}</h2>
            </div>
          </div>

        </div>

        <div className="admin-actions">

          <Link
            to="/create-election"
            className="admin-action-card"
          >
            <div className="action-icon">
              ＋
            </div>

            <div>
              <h3>Create Election</h3>

              <p>
                Create a new blockchain voting campaign.
              </p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>

          <Link
            to="/authorise-voter"
            className="admin-action-card"
          >
            <div className="action-icon">
              🛡
            </div>

            <div>
              <h3>Authorise Voter</h3>

              <p>
                Add approved wallet addresses to an election.
              </p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>

          <Link
            to="/elections"
            className="admin-action-card"
          >
            <div className="action-icon">
              🗳
            </div>

            <div>
              <h3>Manage Elections</h3>

              <p>
                View blockchain election campaigns.
              </p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>

          <Link
            to="/results"
            className="admin-action-card"
          >
            <div className="action-icon">
              📊
            </div>

            <div>
              <h3>View Results</h3>

              <p>
                View automatic election results and vote totals.
              </p>
            </div>

            <span className="action-arrow">
              →
            </span>
          </Link>

        </div>

        <div className="recent-elections">

          <div className="recent-title">
            <div>
              <h2>Recent Elections</h2>

              <p>
                Elections retrieved directly from the Sepolia
                blockchain.
              </p>
            </div>

            <Link to="/elections">
              View All →
            </Link>
          </div>

          {elections.length === 0 ? (
            <StatusMessage
              type="loading"
              message="No elections have been created yet."
            />
          ) : (
            elections.slice(0, 3).map((election) => (
              <div
                className="admin-election-row"
                key={election.id}
              >

                <div>
                  <h3>
                    {election.title}
                  </h3>

                  <p>
                    Election #{election.id}
                  </p>
                </div>

                <span
                  className={
                    election.status === "Active"
                      ? "admin-active"
                      : ""
                  }
                >
                  {election.status}
                </span>

                <div>
                  <span className="table-label">
                    Deadline
                  </span>

                  <strong>
                    {formatDate(election.endTime)}
                  </strong>
                </div>

                <div>
                  <span className="table-label">
                    Votes
                  </span>

                  <strong>
                    {election.votes}
                  </strong>
                </div>

                <Link
                  to="/results"
                  className="view-admin-result"
                >
                  View Results
                </Link>

              </div>
            ))
          )}

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;