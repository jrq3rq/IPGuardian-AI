// src/components/ErrorDisplay.jsx - Error popup with close button
function ErrorDisplay({ message, onClose }) {
  return (
    <div className="error-display">
      <p>{message}</p>
      <button onClick={onClose}>Close</button>
    </div>
  )
}

export default ErrorDisplay