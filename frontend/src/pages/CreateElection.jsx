import { useState } from "react";
import StatusMessage from "../components/StatusMessage";
import {
  connectWallet,
  getVotingContract,
} from "../utils/web3";

function CreateElection() {
  const [title, setTitle] = useState("");
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      type: "",
      message: "",
    });

    if (!title || !option1 || !option2 || !startTime || !endTime) {
      setStatus({
        type: "error",
        message: "Please complete all election details.",
      });
      return;
    }

    if (
      option1.trim().toLowerCase() ===
      option2.trim().toLowerCase()
    ) {
      setStatus({
        type: "error",
        message: "Candidate options must be different.",
      });
      return;
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setStatus({
        type: "error",
        message:
          "End date and time must be after the start date and time.",
      });
      return;
    }

    try {
      setIsLoading(true);

      setStatus({
        type: "loading",
        message: "Please confirm the transaction in MetaMask.",
      });

      // Connect MetaMask wallet
      await connectWallet();

      // Get the deployed Voting smart contract
      const contract = await getVotingContract();

      // Convert dates to Unix timestamps
      const startTimestamp = Math.floor(
        new Date(startTime).getTime() / 1000
      );

      const endTimestamp = Math.floor(
        new Date(endTime).getTime() / 1000
      );

      const candidates = [
        option1.trim(),
        option2.trim(),
      ];

      // Send transaction to Sepolia
      const transaction = await contract.createElection(
        title.trim(),
        candidates,
        startTimestamp,
        endTimestamp
      );

      setStatus({
        type: "loading",
        message:
          "Transaction submitted. Waiting for blockchain confirmation...",
      });

      // Wait until transaction is confirmed
      await transaction.wait();

      setStatus({
        type: "success",
        message:
          "Election successfully created on the Sepolia blockchain.",
      });

      // Clear form after successful creation
      setTitle("");
      setOption1("");
      setOption2("");
      setStartTime("");
      setEndTime("");
    } catch (error) {
      console.error("Create election error:", error);

      let errorMessage =
        "Failed to create the election. Please try again.";

      if (error?.code === 4001) {
        errorMessage =
          "MetaMask transaction was rejected.";
      } else if (
        error?.shortMessage?.includes(
          "Only organiser"
        ) ||
        error?.reason?.includes(
          "Only organiser"
        )
      ) {
        errorMessage =
          "Only the organiser wallet can create an election.";
      } else if (error?.shortMessage) {
        errorMessage = error.shortMessage;
      } else if (error?.reason) {
        errorMessage = error.reason;
      }

      setStatus({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="create-election-page">
      <div className="create-election-wrapper">
        <div className="create-election-header">
          <span className="section-badge">
            Organiser Panel
          </span>

          <h1>
            Create a New <span>Election</span>
          </h1>

          <p>
            Create a secure blockchain voting campaign by entering
            the election details below.
          </p>
        </div>

        <form
          className="election-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group full-width">
            <label>Election Title</label>

            <input
              type="text"
              placeholder="e.g. Student Council Election 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Candidate / Option 1</label>

              <input
                type="text"
                placeholder="Enter first option"
                value={option1}
                onChange={(e) => setOption1(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Candidate / Option 2</label>

              <input
                type="text"
                placeholder="Enter second option"
                value={option2}
                onChange={(e) => setOption2(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date & Time</label>

              <input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date & Time</label>

              <input
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-note">
            <span>🔐</span>

            <p>
              Election creation will be confirmed through MetaMask
              and recorded on the Sepolia blockchain.
            </p>
          </div>

          <StatusMessage
            type={status.type}
            message={status.message}
          />

          <button
            type="submit"
            className="create-election-btn"
            disabled={isLoading}
          >
            {isLoading
              ? "Creating Election..."
              : "+ Create Election"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default CreateElection;