// src/main.jsx
import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ChatProvider } from './context/ChatContext.jsx'

// Import global + chat styles (keep only what exists)
import './index.css'
import './styles/ChatWindow.css'
import './styles/InputForm.css'
import './styles/MessageBubble.css'
import './styles/Prompts.css'

function Root() {
  useEffect(() => {
    // Hide loading screen once React mounts and app is ready
    const loader = document.getElementById('loading-screen')
    if (loader) {
      // Small delay for smooth transition (adjust if needed)
      setTimeout(() => {
        loader.classList.add('hidden')
        // Remove from DOM after fade-out to clean up
        setTimeout(() => loader.remove(), 600)
      }, 800)
    }
  }, [])

  return (
    <ChatProvider>
      <App />
    </ChatProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)