import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { connectWallet } from "../utils/web3";

const ADMIN_WALLET =
  "0xe5c4891Bc1A70a1E093478ab2ce348AeAA62708c";

function Navbar() {
  const navigate = useNavigate();

  const [walletAddress, setWalletAddress] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [walletError, setWalletError] = useState("");

  const isAdmin =
    walletAddress &&
    walletAddress.toLowerCase() === ADMIN_WALLET.toLowerCase();

  const handleConnectWallet = async () => {
    try {
      setConnecting(true);
      setWalletError("");

      const wallet = await connectWallet();

      setWalletAddress(wallet.address);

      const admin =
        wallet.address.toLowerCase() ===
        ADMIN_WALLET.toLowerCase();

      if (admin) {
        navigate("/admin");
      } else {
        navigate("/elections");
      }
    } catch (error) {
      console.error(error);

      if (error.code === 4001) {
        setWalletError("Wallet connection was rejected.");
      } else {
        setWalletError(
          error.message || "Unable to connect wallet."
        );
      }
    } finally {
      setConnecting(false);
    }
  };

  useEffect(() => {
    if (!window.ethereum) {
      return;
    }

    const checkExistingWallet = async () => {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
        }
      } catch (error) {
        console.error(
          "Unable to check existing wallet:",
          error
        );
      }
    };

    checkExistingWallet();

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        setWalletAddress("");
        navigate("/");
        return;
      }

      const newAddress = accounts[0];

      setWalletAddress(newAddress);

      const admin =
        newAddress.toLowerCase() ===
        ADMIN_WALLET.toLowerCase();

      if (admin) {
        navigate("/admin");
      } else {
        navigate("/elections");
      }
    };

    window.ethereum.on(
      "accountsChanged",
      handleAccountsChanged
    );

    return () => {
      window.ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
      );
    };
  }, [navigate]);

  return (
    <>
      <nav className="navbar">

        <Link to="/" className="logo">
          <span className="logo-icon">◆</span>
          Vote<span>Chain</span>
        </Link>

        <div className="nav-links">

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/elections">
            Elections
          </NavLink>

          {isAdmin && (
            <NavLink to="/admin">
              Dashboard
            </NavLink>
          )}

          {isAdmin && (
            <NavLink to="/authorise-voter">
              Voter Access
            </NavLink>
          )}

          <NavLink to="/results">
            Results
          </NavLink>

        </div>

        <button
          className={`wallet-btn ${
            walletAddress ? "wallet-connected" : ""
          }`}
          onClick={handleConnectWallet}
          disabled={connecting}
        >
          <span>
            {walletAddress ? "✓" : "▣"}
          </span>

          {connecting
            ? "Connecting..."
            : walletAddress
            ? isAdmin
              ? "Admin Connected"
              : "Wallet Connected"
            : "Connect Wallet"}
        </button>

      </nav>

      {walletError && (
        <div className="wallet-error">
          {walletError}
        </div>
      )}
    </>
  );
}

export default Navbar;