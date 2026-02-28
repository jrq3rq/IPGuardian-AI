import { useContext, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble.jsx'
import { ChatContext } from '../context/ChatContext.jsx'

function ChatWindow() {
  const { messages, isLoading } = useContext(ChatContext)
  const messagesEndRef = useRef(null)
  const prevMessagesLengthRef = useRef(messages.length)
  const hasScrolledRef = useRef(false) // Track if we've ever scrolled

  useEffect(() => {
    if (!messagesEndRef.current) return

    const container = messagesEndRef.current.parentElement
    const isNearBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight < 150 // within 150px of bottom

    const isNewMessage = messages.length > prevMessagesLengthRef.current

    // Scroll conditions:
    // 1. New message added AND user was near bottom
    // 2. First time we have messages (initial load with content)
    if ((isNewMessage && isNearBottom) || (!hasScrolledRef.current && messages.length > 0)) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
      hasScrolledRef.current = true
    }

    prevMessagesLengthRef.current = messages.length
  }, [messages, isLoading])

  return (
    <div className="chat-window">
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
      {isLoading && <div className="loading-indicator">AI is thinking...</div>}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ChatWindow