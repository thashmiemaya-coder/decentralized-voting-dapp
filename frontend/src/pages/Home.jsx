import { Link } from "react-router-dom";

function Home() {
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
            <Link to="/elections" className="primary-btn">
              🗳 View Elections
            </Link>

            <Link to="/create-election" className="secondary-btn">
              ＋ Create Election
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
          <div className="feature-icon">🛡</div>
          <div>
            <h3>Secure</h3>
            <p>
              Verified blockchain wallets protect the integrity of the voting
              process.
            </p>
          </div>
        </div>

        <div className="feature-card">
          <div className="feature-icon">◉</div>
          <div>
            <h3>Transparent</h3>
            <p>
              All voting activity is recorded on the blockchain for full
              transparency.
            </p>
          </div>
        </div>

        <div className="feature-card">
          <div className="feature-icon">▤</div>
          <div>
            <h3>Auditable</h3>
            <p>
              Election activity and results can be independently verified by
              anyone.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-item">
          <span className="stat-icon">👥</span>
          <div>
            <h2>250+</h2>
            <p>Active Elections</p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">👤</span>
          <div>
            <h2>12K+</h2>
            <p>Registered Voters</p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">⬡</span>
          <div>
            <h2>5K+</h2>
            <p>Votes Cast</p>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon">🛡</span>
          <div>
            <h2>100%</h2>
            <p>Blockchain Secured</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;