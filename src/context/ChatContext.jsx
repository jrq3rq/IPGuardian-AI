// src/context/ChatContext.jsx - Global state for chat (messages, loading, error, API key)
import { createContext, useState, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import apiService from '../services/apiService.js'

export const ChatContext = createContext(null)

export function ChatProvider({ children }) {
  const [messages, setMessages] = useLocalStorage('chatHistory', [])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = useCallback(async (userMessage) => {
    const newMessages = [...messages, { role: 'user', content: userMessage }]
    setMessages(newMessages)
    setIsLoading(true)
    setError(null)

    try {
      const response = await apiService.generateResponse(newMessages)
      setMessages([...newMessages, { role: 'assistant', content: response }])
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [messages, setMessages])

  const clearHistory = () => setMessages([])

  const clearError = () => setError(null)

  return (
    <ChatContext.Provider value={{ messages, isLoading, error, sendMessage, clearHistory, clearError }}>
      {children}
    </ChatContext.Provider>
  )
}