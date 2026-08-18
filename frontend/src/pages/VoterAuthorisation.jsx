import { useState } from "react";
import StatusMessage from "../components/StatusMessage";

function VoterAuthorisation() {
  const [walletAddress, setWalletAddress] = useState("");
  const [electionId, setElectionId] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleAuthorise = (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (!walletAddress || !electionId) {
      setStatus({
        type: "error",
        message: "Please complete all fields.",
      });

      return;
    }

    const walletPattern = /^0x[a-fA-F0-9]{40}$/;

    if (!walletPattern.test(walletAddress.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid Ethereum wallet address.",
      });

      return;
    }

    setStatus({
      type: "success",
      message: "Voter wallet address is ready for authorisation.",
    });

    // Later:
    // Smart contract voter authorisation function
    // can be connected here.
  };

  return (
    <section className="authorise-page">
      <div className="authorise-container">

        <div className="authorise-header">
          <span className="section-badge">
            Organiser Access
          </span>

          <h1>
            Authorise a <span>Voter</span>
          </h1>

          <p>
            Add an approved blockchain wallet address to the election
            whitelist.
          </p>
        </div>

        <div className="authorise-layout">

          <div className="authorise-info-card">
            <div className="authorise-icon">
              🛡
            </div>

            <h2>
              Verified Voting
            </h2>

            <p>
              Only approved blockchain wallet addresses should be allowed
              to participate in an election.
            </p>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>
                  Wallet Verification
                </strong>

                <p>
                  Each voter is identified by a blockchain address.
                </p>
              </div>
            </div>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>
                  Controlled Access
                </strong>

                <p>
                  Only whitelisted addresses can cast a vote.
                </p>
              </div>
            </div>

            <div className="authorise-feature">
              <span>✓</span>

              <div>
                <strong>
                  Secure Elections
                </strong>

                <p>
                  Unauthorised wallets are rejected by the smart contract.
                </p>
              </div>
            </div>
          </div>

          <form
            className="authorise-form"
            onSubmit={handleAuthorise}
          >

            <h2>
              Add Eligible Voter
            </h2>

            <p className="authorise-form-description">
              Enter the voter's wallet address and select the election.
            </p>

            <div className="form-group">
              <label>
                Election
              </label>

              <select
                value={electionId}
                onChange={(e) =>
                  setElectionId(e.target.value)
                }
                required
              >
                <option value="">
                  Select an election
                </option>

                <option value="1">
                  Student Council Election 2026
                </option>

                <option value="2">
                  Best Final Year Project
                </option>

                <option value="3">
                  Tech Club President Election
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>
                Voter Wallet Address
              </label>

              <input
                type="text"
                placeholder="0x..."
                value={walletAddress}
                onChange={(e) =>
                  setWalletAddress(e.target.value)
                }
                required
              />
            </div>

            <div className="wallet-example">
              <span>🔗</span>

              <p>
                Enter the voter's Ethereum wallet address exactly as
                provided.
              </p>
            </div>

            <StatusMessage
              type={status.type}
              message={status.message}
            />

            <button
              type="submit"
              className="authorise-voter-btn"
            >
              🛡 Authorise Voter
            </button>

            <p className="authorise-note">
              MetaMask confirmation will be required after smart contract
              integration.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
}

export default VoterAuthorisation;