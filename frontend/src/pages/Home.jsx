import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getVotingContractReadOnly } from "../utils/web3";

function Home() {
  const [stats, setStats] = useState({
    totalElections: 0,
    activeElections: 0,
    totalVotes: 0,
  });

  useEffect(() => {
    const loadBlockchainStats = async () => {
      try {
        const contract = await getVotingContractReadOnly();

        const electionCount = Number(
          await contract.electionCount()
        );

        let activeCount = 0;
        let voteTotal = 0;

        const currentTime = Math.floor(Date.now() / 1000);

        for (let i = 1; i <= electionCount; i++) {
          const electionData = await contract.elections(i);

          const startTime = Number(electionData[2]);
          const endTime = Number(electionData[3]);
          const exists = electionData[4];

          if (!exists) {
            continue;
          }

          if (
            currentTime >= startTime &&
            currentTime <= endTime
          ) {
            activeCount++;
          }

          const resultData = await contract.getResults(i);
          const voteCounts = resultData[1];

          const electionVotes = voteCounts.reduce(
            (total, votes) => total + Number(votes),
            0
          );

          voteTotal += electionVotes;
        }

        setStats({
          totalElections: electionCount,
          activeElections: activeCount,
          totalVotes: voteTotal,
        });
      } catch (error) {
        console.error("Home blockchain stats error:", error);
      }
    };

    loadBlockchainStats();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-left">

          <div className="hero-badge">
            ⚡ Blockchain Powered Voting
          </div>

          <h1>
            Secure Voting.
            <span>Transparent Results.</span>
          </h1>

          <p className="hero-description">
            A decentralized voting platform designed to provide secure,
            transparent and auditable elections using blockchain technology.
          </p>

          <div className="hero-buttons">

            <Link
              to="/elections"
              className="primary-btn"
            >
              🗳 View Elections
            </Link>

            <Link
              to="/results"
              className="secondary-btn"
            >
              📊 View Results
            </Link>

          </div>
        </div>

        <div className="hero-right">

          <div className="glow-circle"></div>

          <div className="ballot-box">

            <div className="ballot-paper">
              ✓
            </div>

            <div className="ballot-slot"></div>

            <div className="shield">
              ✓
            </div>

          </div>

          <div className="floating-card card-one">
            <span>🛡</span>

            <div>
              <strong>Verified &</strong>
              <p>Secure</p>
            </div>
          </div>

          <div className="floating-card card-two">
            <span>◉</span>

            <div>
              <strong>Transparent</strong>
            </div>
          </div>

          <div className="floating-card card-three">
            <span>▤</span>

            <div>
              <strong>Auditable</strong>
            </div>
          </div>

        </div>
      </section>

      <section className="feature-section">

        <div className="feature-card">
          <div className="feature-icon">
            🛡
          </div>

          <div>
            <h3>Secure</h3>

            <p>
              Verified blockchain wallet addresses are used to control
              access to elections.
            </p>
          </div>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            ◉
          </div>

          <div>
            <h3>Transparent</h3>

            <p>
              Voting transactions and election activity are recorded
              through the deployed smart contract.
            </p>
          </div>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            ▤
          </div>

          <div>
            <h3>Auditable</h3>

            <p>
              Election results are retrieved directly from blockchain
              data for transparent verification.
            </p>
          </div>
        </div>

      </section>

      <section className="stats-section">

        <div className="stat-item">
          <span className="stat-icon">
            🗳
          </span>

          <div>
            <h2>
              {stats.totalElections}
            </h2>

            <p>
              Total Elections
            </p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">
            ✓
          </span>

          <div>
            <h2>
              {stats.activeElections}
            </h2>

            <p>
              Active Elections
            </p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">
            📊
          </span>

          <div>
            <h2>
              {stats.totalVotes}
            </h2>

            <p>
              Votes Recorded
            </p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">
            ⬡
          </span>

          <div>
            <h2>
              Sepolia
            </h2>

            <p>
              Ethereum Testnet
            </p>
          </div>
        </div>

      </section>
    </>
  );
}

export default Home;