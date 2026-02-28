// src/components/MessageBubble.jsx - Fixed copy button (only on AI messages, hover only)

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

function MessageBubble({ message }) {
  const { role, content } = message
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Only show copy for AI responses
  const isAI = role === 'assistant' || role === 'system' // include system if needed

  return (
    <div className={`message-bubble ${role === 'user' ? 'user-message' : 'ai-message'}`}>
      <div className="message-content">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>

      {isAI && (
        <button
          onClick={handleCopy}
          className="copy-button"
          title={copied ? 'Copied!' : 'Copy message'}
          aria-label={copied ? 'Copied!' : 'Copy message'}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      )}
    </div>
  )
}

export default MessageBubble