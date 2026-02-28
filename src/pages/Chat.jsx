import { useContext } from 'react'
import ChatWindow from '../components/ChatWindow.jsx'
import InputForm from '../components/InputForm.jsx'
import ErrorDisplay from '../components/ErrorDisplay.jsx'
import { ChatContext } from '../context/ChatContext.jsx'

function Chat() {
  const { error, clearError, clearHistory } = useContext(ChatContext)

  return (
    <div className="chat-page-wrapper">
      {/* Full-page background */}
      <div className="chat-background"></div>

      {/* Centered card */}
      <div className="chat-card">
        {/* Card header (page title + clear button) */}
        <div className="chat-card-header">
          <h2>IPGuardian Chat</h2>
          <button onClick={clearHistory} className="clear-button">
            Clear Chat
          </button>
        </div>

        {/* Main chat content */}
        <div className="chat-card-body">
          <ChatWindow />
          <InputForm />
        </div>

        {/* Error overlay inside card */}
        {error && <ErrorDisplay message={error} onClose={clearError} />}
      </div>

    </div>
  )
}

export default Chat