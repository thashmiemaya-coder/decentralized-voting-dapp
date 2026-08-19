import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusMessage from "../components/StatusMessage";
import { getVotingContractReadOnly } from "../utils/web3";

function Elections() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const loadElections = async () => {
      try {
        setLoading(true);

        const contract = await getVotingContractReadOnly();

        // Get total number of elections created on blockchain
        const count = await contract.electionCount();

        const electionList = [];

        for (let i = 1; i <= Number(count); i++) {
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

          const now = Math.floor(Date.now() / 1000);

          let electionStatus = "Upcoming";

          if (
            now >= Number(startTime) &&
            now <= Number(endTime)
          ) {
            electionStatus = "Active";
          } else if (now > Number(endTime)) {
            electionStatus = "Ended";
          }

          electionList.push({
            id: Number(electionId),
            title,
            description:
              "Secure blockchain election recorded on the Sepolia network.",
            status: electionStatus,
            startTime: Number(startTime),
            endTime: Number(endTime),
          });
        }

        setElections(electionList);

        if (electionList.length === 0) {
          setStatus({
            type: "error",
            message: "No elections have been created yet.",
          });
        }
      } catch (error) {
        console.error("Load elections error:", error);

        setStatus({
          type: "error",
          message:
            "Unable to load elections from the Sepolia blockchain.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadElections();
  }, []);

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  if (loading) {
    return (
      <section className="elections-page">
        <div className="page-heading">
          <h1>
            Explore <span>Elections</span>
          </h1>
        </div>

        <StatusMessage
          type="loading"
          message="Loading elections from the Sepolia blockchain..."
        />
      </section>
    );
  }

  return (
    <section className="elections-page">
      <div className="page-heading">
        <span className="section-badge">
          Live Blockchain Elections
        </span>

        <h1>
          Explore <span>Elections</span>
        </h1>

        <p>
          View active voting campaigns and securely cast your vote
          using your blockchain wallet.
        </p>
      </div>

      <StatusMessage
        type={status.type}
        message={status.message}
      />

      <div className="election-grid">
        {elections.map((election) => (
          <div
            className="election-card"
            key={election.id}
          >
            <div className="election-card-top">
              <div className="election-icon">
                ✓
              </div>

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

            <h2>
              {election.title}
            </h2>

            <p className="election-description">
              {election.description}
            </p>

            <div className="election-info">
              <div>
                <span>
                  Election ID
                </span>

                <strong>
                  #{election.id}
                </strong>
              </div>

              <div>
                <span>
                  Deadline
                </span>

                <strong>
                  {formatDate(election.endTime)}
                </strong>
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