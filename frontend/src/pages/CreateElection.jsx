import { useState } from "react";
import StatusMessage from "../components/StatusMessage";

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

  const handleSubmit = (e) => {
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

    if (option1.trim().toLowerCase() === option2.trim().toLowerCase()) {
      setStatus({
        type: "error",
        message: "Candidate options must be different.",
      });
      return;
    }

    if (new Date(endTime) <= new Date(startTime)) {
      setStatus({
        type: "error",
        message: "End date and time must be after the start date and time.",
      });
      return;
    }

    console.log({
      title,
      option1,
      option2,
      startTime,
      endTime,
    });

    setStatus({
      type: "success",
      message: "Election details are ready to be created.",
    });

    // Later:
    // Smart contract createElection() function can be connected here.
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
              once the smart contract is connected.
            </p>
          </div>

          <StatusMessage
            type={status.type}
            message={status.message}
          />

          <button
            type="submit"
            className="create-election-btn"
          >
            + Create Election
          </button>

        </form>
      </div>
    </section>
  );
}

export default CreateElection;