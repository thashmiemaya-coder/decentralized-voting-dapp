import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <section className="admin-page">
      <div className="admin-container">

        <div className="admin-header">
          <span className="section-badge">Organiser Panel</span>

          <h1>
            Admin <span>Dashboard</span>
          </h1>

          <p>
            Manage elections, authorised voters and blockchain voting results
            from one place.
          </p>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon">🗳</div>
            <div>
              <span>Total Elections</span>
              <h2>3</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">✓</div>
            <div>
              <span>Active Elections</span>
              <h2>2</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">👥</div>
            <div>
              <span>Verified Voters</span>
              <h2>120</h2>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">📊</div>
            <div>
              <span>Total Votes</span>
              <h2>300</h2>
            </div>
          </div>

        </div>

        <div className="admin-actions">

          <Link to="/create-election" className="admin-action-card">
            <div className="action-icon">＋</div>

            <div>
              <h3>Create Election</h3>
              <p>Create a new blockchain voting campaign.</p>
            </div>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/authorise-voter" className="admin-action-card">
            <div className="action-icon">🛡</div>

            <div>
              <h3>Authorise Voter</h3>
              <p>Add approved wallet addresses to an election.</p>
            </div>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/elections" className="admin-action-card">
            <div className="action-icon">🗳</div>

            <div>
              <h3>Manage Elections</h3>
              <p>View active and upcoming election campaigns.</p>
            </div>

            <span className="action-arrow">→</span>
          </Link>

          <Link to="/results" className="admin-action-card">
            <div className="action-icon">📊</div>

            <div>
              <h3>View Results</h3>
              <p>View automatic election results and vote totals.</p>
            </div>

            <span className="action-arrow">→</span>
          </Link>

        </div>

        <div className="recent-elections">

          <div className="recent-title">
            <div>
              <h2>Recent Elections</h2>
              <p>Overview of current voting campaigns.</p>
            </div>

            <Link to="/elections">
              View All →
            </Link>
          </div>

          <div className="admin-election-row">

            <div>
              <h3>Student Council Election 2026</h3>
              <p>Election #1</p>
            </div>

            <span className="admin-active">Active</span>

            <div>
              <span className="table-label">Deadline</span>
              <strong>20 Aug 2026</strong>
            </div>

            <Link to="/results" className="view-admin-result">
              View Results
            </Link>

          </div>

          <div className="admin-election-row">

            <div>
              <h3>Best Final Year Project</h3>
              <p>Election #2</p>
            </div>

            <span className="admin-active">Active</span>

            <div>
              <span className="table-label">Deadline</span>
              <strong>21 Aug 2026</strong>
            </div>

            <Link to="/results" className="view-admin-result">
              View Results
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AdminDashboard;