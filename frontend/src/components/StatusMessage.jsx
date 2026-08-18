function StatusMessage({ type, message }) {
  if (!message) return null;

  return (
    <div className={`status-message ${type}`}>
      {type === "success" && "✓ "}
      {type === "error" && "⚠ "}
      {type === "loading" && "⏳ "}
      {message}
    </div>
  );
}

export default StatusMessage;