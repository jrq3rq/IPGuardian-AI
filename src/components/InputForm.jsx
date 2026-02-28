// src/components/InputForm.jsx - Message input with send button and enter submit
import { useContext, useState } from 'react'
import { ChatContext } from '../context/ChatContext.jsx'

function InputForm() {
  const { sendMessage } = useContext(ChatContext)
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      sendMessage(input)
      setInput('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about patents, prior art, or IP strategy..."
        className="message-input"
        disabled={useContext(ChatContext).isLoading}
      />
      <button type="submit" className="send-button" disabled={useContext(ChatContext).isLoading}>
        Send
      </button>
    </form>
  )
}

export default InputForm